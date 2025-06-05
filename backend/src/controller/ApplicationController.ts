import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Candidate } from "src/entity/Candidate";
import { ApplicationReview } from "src/entity/ApplicationReview";
import { CandidateType } from "../enums/CandidateType";
import { Course } from "src/entity/Course";
import { Application } from "src/entity/Application";

export class ApplicationController {
    // initialise repo instances
    private applicationRepo = AppDataSource.getRepository(Application);
    private candidateRepo = AppDataSource.getRepository(Candidate);
    private courseRepo = AppDataSource.getRepository(Course);
    private reviewRepo = AppDataSource.getRepository(ApplicationReview);
    
    async createApplication(req: Request, res: Response) {
        const { 
            candidateId, 
            courseId, 
            roleType, 
            previousRoles, 
            availability, 
            skills, 
            academicCredentials 
        } = req.body;

        if (!candidateId || !courseId || !roleType) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        try {
            // verify candidate and course exist
            const candidate = await this.candidateRepo.findOneBy({ candidate_id: parseInt(candidateId) });
            const course = await this.courseRepo.findOneBy({ course_id: parseInt(courseId) });

            if (!candidate || !course) {
                return res.status(404).json({ message: "Candidate or Course not found" });
            }

            const application = this.applicationRepo.create({
                role_type: roleType,
                previous_roles: previousRoles,
                availability: availability,
                skills: skills,
                academic_credentials: academicCredentials,
                candidate: candidate,
                course: course
            });

            const savedApplication = await this.applicationRepo.save(application);
            return res.status(201).json(savedApplication);
        } catch (error) {
            return res.status(500).json({ message: "Error creating application", error });
        }
    }

    async getApplicationsByCandidate(req: Request, res: Response) {
        const candidateId = parseInt(req.params.candidateId);

        if (isNaN(candidateId)) {
            return res.status(400).json({ message: "Invalid candidate ID" });
        }

        try {
            const applications = await this.applicationRepo.find({
                where: { candidate: { candidate_id: candidateId } },
                relations: ["course", "applicationReviews"]
            });

            return res.json(applications);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching applications", error });
        }
    }

    async getApplicationsByCourse(req: Request, res: Response) {
        const courseId = parseInt(req.params.courseId);

        if (isNaN(courseId)) {
            return res.status(400).json({ message: "Invalid course ID" });
        }

        try {
            const applications = await this.applicationRepo.find({
                where: { course: { course_id: courseId } },
                relations: ["candidate", "applicationReviews"]
            });

            return res.json(applications);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching applications", error });
        }
    }

    async updateApplications(req: Request, res: Response) {
        const applicationId = parseInt(req.params.id);
        const { roleType, previousRoles, availability, skills, academicCredentials } = req.body;

        if (isNaN(applicationId)) {
            return res.status(400).json({ message: "Invalid application ID" });
        }

        try {
            const application = await this.applicationRepo.findOneBy({ application_id: applicationId });

            if (!application) {
                return res.status(404).json({ message: "Application not found" });
            }

            this.applicationRepo.merge(application, {
                role_type: roleType,
                previous_roles: previousRoles,
                availability: availability,
                skills: skills,
                academic_credentials: academicCredentials
            });

            const updatedApplication = await this.applicationRepo.save(application);
            return res.json(updatedApplication);
        } catch (error) {
            return res.status(500).json({ message: "Error updating application", error });
        }
    }

    async deleteApplication(req: Request, res: Response) {
        const applicationId = parseInt(req.params.id);

        if (isNaN(applicationId)) {
            return res.status(400).json({ message: "Invalid application ID" });
        }

        try {
            const application = await this.applicationRepo.findOneBy({ application_id: applicationId });

            if (!application) {
                return res.status(404).json({ message: "Application not found" });
            }

            await this.applicationRepo.remove(application);
            return res.json({ message: "Application deleted successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Error deleting application", error });
        }
    }

    async getApplicationReviews(req: Request, res: Response) {
        const applicationId = parseInt(req.params.id);

        if (isNaN(applicationId)) {
            return res.status(400).json({ message: "Invalid application ID" });
        }

        try {
            const reviews = await this.reviewRepo.find({
                where: { application: { application_id: applicationId } },
                relations: ["lecturer"]
            });

            return res.json(reviews);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching application reviews", error });
        }
    }
}