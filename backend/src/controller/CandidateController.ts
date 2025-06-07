import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { Application } from "../entity/Application";
import { Candidate } from "../entity/Candidate";

export class CandidateController {
    // initialise repo instances
    private userRepo = AppDataSource.getRepository(User);
    private applicationRepo = AppDataSource.getRepository(Application);
    private candidateRepo = AppDataSource.getRepository(Candidate)

        
    async getCandidateIdFromUser(userId: number) {

        const candidateRepo = AppDataSource.getRepository(Candidate);

        // Find the candidate related to the user
        const candidate = await candidateRepo.findOne({
            where: { user: { user_id: userId } }, 
        });

        if (!candidate) {
            throw new Error("Candidate not found for the provided user_id");
        }

        // Return the candidate_id
        return candidate.candidate_id;
    }
    
    
    // async getCandidateById(req: Request, res: Response) {
    //     const candidateId = parseInt(req.params.id);

    //     if (isNaN(candidateId)) {
    //         return res.status(400).json({ message: "Invalid candidate ID" });
    //     }
    //     try {
    //         const candidate = await this.userRepo.findOne({
    //             where: { user_id: candidateId },
    //             relations: ["candidate", "candidate.applications"]
    //         });

    //         if (!candidate) {
    //             return res.status(404).json({ message: "Candidate not found" });
    //         }

    //         return res.json(candidate);
    //     }
    //     catch (error) {
    //         return res.status(500).json({ message: "Error fetching candidate", error });
    //     }
    // }



    // async getCandidateApplications(req: Request, res: Response) {
    //     const candidateId = parseInt(req.params.id);

    //     if (isNaN(candidateId)) {
    //         return res.status(400).json({ message: "Invalid candidate ID" });
    //     }

    //     try {
    //         // find all applications for the candidate
    //         const applications = await this.applicationRepo.find({
    //             where: { candidate: { candidate_id: candidateId } },
    //             relations: ["course", "applicationReviews"]
    //         });

    //         if (!applications) {
    //             return res.status(404).json({ message: "No applications found for this candidate" });
    //         }

    //         return res.json(applications);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error fetching applications", error });
    //     }
    // }

    // async getApplicationStatus(req: Request, res: Response) {
    //     const candidateId = parseInt(req.params.candidateId);
    //     const applicationId = parseInt(req.params.applicationId);

    //     if (isNaN(candidateId) || isNaN(applicationId)) {
    //         return res.status(400).json({ message: "Invalid candidate ID or application ID" });
    //     }

    //     try {
    //         // find the specific application and its reviews
    //         const application = await this.applicationRepo.findOne({
    //             where: {
    //                 application_id: applicationId,
    //                 candidate: { candidate_id: candidateId }
    //             },
    //             relations: ["applicationReviews", "course"]
    //         });

    //         if (!application) {
    //             return res.status(404).json({ message: "Application not found" });
    //         }

    //         // return application status information
    //         const statusInfo = {
    //             applicationId: application.application_id,
    //             course: application.course,
    //             reviews: application.applicationReviews,
    //         };

    //         return res.json(statusInfo);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error fetching application status", error });
    //     }
    // }
}