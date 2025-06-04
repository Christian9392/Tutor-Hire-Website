import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Lecturer } from "../entity/Lecturer";
import { ApplicationReview } from "../entity/ApplicationReview";
import { Application } from "../entity/Application";

export class ReviewController {
    // initialise repo instances
    private lecturerRepo = AppDataSource.getRepository(Lecturer);
    private applicationReviewRepo = AppDataSource.getRepository(ApplicationReview);
    private applicationRepo = AppDataSource.getRepository(Application);

    async createReview(req: Request, res: Response) {
        const { lecturerId, applicationId, selected, ranking, comment } = req.body;

        if (!lecturerId || !applicationId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        try {
            const lecturer = await this.lecturerRepo.findOneBy({ lecturer_id: lecturerId });
            const application = await this.applicationRepo.findOneBy({ application_id: applicationId });

            if (!lecturer || !application) {
                return res.status(404).json({ message: "Lecturer or Application not found" });
            }

            const review = this.applicationReviewRepo.create({
                selected: selected || false,
                ranking: ranking || "0",
                comment: comment || "",
                lecturer: lecturer,
                application: application
            });

            const savedReview = await this.applicationReviewRepo.save(review);
            return res.status(201).json(savedReview);
        } catch (error) {
            return res.status(500).json({ message: "Error creating review", error });
        }
    }

    async updateReview(req: Request, res: Response) {
        const reviewId = parseInt(req.params.id);
        const { selected, ranking, comment } = req.body;

        if (isNaN(reviewId)) {
            return res.status(400).json({ message: "Invalid review ID" });
        }

        try {
            const review = await this.applicationReviewRepo.findOneBy({ 
                application_review_id: reviewId 
            });

            if (!review) {
                return res.status(404).json({ message: "Review not found" });
            }

            this.applicationReviewRepo.merge(review, {
                selected: selected !== undefined ? selected : review.selected,
                ranking: ranking || review.ranking,
                comment: comment || review.comment
            });

            const updatedReview = await this.applicationReviewRepo.save(review);
            return res.json(updatedReview);
        } catch (error) {
            return res.status(500).json({ message: "Error updating review", error });
        }
    }

    async getReviewsByLecturer(req: Request, res: Response) {
        const lecturerId = parseInt(req.params.lecturerId);

        if (isNaN(lecturerId)) {
            return res.status(400).json({ message: "Invalid lecturer ID" });
        }

        try {
            const reviews = await this.applicationReviewRepo.find({
                where: { lecturer: { lecturer_id: lecturerId } },
                relations: ["application", "application.candidate"]
            });

            return res.json(reviews);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching reviews", error });
        }
    }

    async getReviewsByApplication(req: Request, res: Response) {
        const applicationId = parseInt(req.params.applicationId);

        if (isNaN(applicationId)) {
            return res.status(400).json({ message: "Invalid application ID" });
        }

        try {
            const reviews = await this.applicationReviewRepo.find({
                where: { application: { application_id: applicationId } },
                relations: ["lecturer"]
            });

            return res.json(reviews);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching reviews", error });
        }
    }
    
    async selectCandidate(req: Request, res: Response) {
        const reviewId = parseInt(req.params.id);
        const { selected } = req.body;

        if (isNaN(reviewId)) {
            return res.status(400).json({ message: "Invalid review ID" });
        }

        try {
            const review = await this.applicationReviewRepo.findOne({
                where: { application_review_id: reviewId },
                relations: ["application"]
            });

            if (!review) {
                return res.status(404).json({ message: "Review not found" });
            }

            review.selected = selected;
            await this.applicationReviewRepo.save(review);

            return res.json({ message: "Candidate selection updated", review });
        } catch (error) {
            return res.status(500).json({ message: "Error selecting candidate", error });
        }
    }

    async rankApplications(req: Request, res: Response) {
        const { applicationIds, rankings } = req.body;

        if (!Array.isArray(applicationIds) || !Array.isArray(rankings) || 
            applicationIds.length !== rankings.length) {
            return res.status(400).json({ message: "Invalid input data" });
        }

        try {
            const updates = applicationIds.map(async (appId, index) => {
                const review = await this.applicationReviewRepo.findOneBy({ 
                    application_review_id: appId 
                });
                if (review) {
                    review.ranking = rankings[index];
                    return this.applicationReviewRepo.save(review);
                }
            });

            await Promise.all(updates);
            return res.json({ message: "Rankings updated successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Error updating rankings", error });
        }
    }
}