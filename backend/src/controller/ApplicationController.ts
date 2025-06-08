import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Candidate } from "../entity/Candidate";
import { ApplicationReview } from "../entity/ApplicationReview";
import { Course } from "../entity/Course";
import { Application } from "../entity/Application";
import { CandidateType } from "../enums/CandidateType";  // Import CandidateType enum

export class ApplicationController {
    // initialise repo instances
    private applicationRepo = AppDataSource.getRepository(Application);
    private candidateRepo = AppDataSource.getRepository(Candidate);
    private courseRepo = AppDataSource.getRepository(Course);
    private reviewRepo = AppDataSource.getRepository(ApplicationReview);

    // Method to get Candidate from userId
    async getCandidateFromUser(userId: number) {
        // Find the candidate related to the user
        const candidate = await this.candidateRepo.findOne({
            where: { user: { user_id: userId } },
        });

        if (!candidate) {
            throw new Error("Candidate not found for the provided user_id");
        }

        // Return the candidate
        return candidate;
    }

    // Method to create application
async createApplication(req: Request, res: Response) {
    const { 
            user_id, 
            selectedCourse = 'No Course selected', 
            selectedRole = CandidateType.TUTOR, 
            previousRoles = 'No previous roles', 
            availability = 'Not specified',
            skills = 'No skills specified', 
            selectedAcademicCredentials = 'No credentials'
        } = req.body;



        try {
            // Find candidate from user_id
            const candidate = await this.getCandidateFromUser(user_id);

            // Fetch the course using the selectedCourse (course_code)
            const course = await this.courseRepo.findOne({
                where: { course_code: selectedCourse }, 
            });

            if (!course) {
                return res.status(404).json({ message: "Course not found" });
            }

            // Create the Application entity
            const application = this.applicationRepo.create({
                role_type: selectedRole as CandidateType, 
                previous_roles: previousRoles,
                availability: availability,
                skills: skills,
                academic_credentials: selectedAcademicCredentials,
                candidate: candidate,  // Add the candidate relation
                course: course,  // Add the course relation (use the course entity, not the course code)
            });

            // Save the application
            const savedApplication = await this.applicationRepo.save(application);

            return res.status(201).json(savedApplication);
        } catch (error) {
            console.error('Error creating application:', error);
            return res.status(500).json({ message: "Error creating application", error });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const applications = await this.applicationRepo.find({
                relations: [
                    "candidate",        // Join Candidate
                    "candidate.user",   // Join User through Candidate
                    "course",           // Join Course
                    "applicationReviews",  // Join ApplicationReviews
                    "applicationReviews.lecturer",
                    "applicationReviews.lecturer.user"
                ]
            });

            return res.json(applications);
        } catch (error) {
            console.error("Error fetching applications:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }


    // // Method to get applications by candidate
    // async getApplicationsByCandidate(req: Request, res: Response) {
    //     const candidateId = parseInt(req.params.candidateId);

    //     if (isNaN(candidateId)) {
    //         return res.status(400).json({ message: "Invalid candidate ID" });
    //     }

    //     try {
    //         const applications = await this.applicationRepo.find({
    //             where: { candidate: { candidate_id: candidateId } },
    //             relations: ["course", "applicationReviews"],
    //         });

    //         return res.json(applications);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error fetching applications", error });
    //     }
    // }

    // // Method to get applications by course
    // async getApplicationsByCourse(req: Request, res: Response) {
    //     const courseId = parseInt(req.params.courseId);

    //     if (isNaN(courseId)) {
    //         return res.status(400).json({ message: "Invalid course ID" });
    //     }

    //     try {
    //         const applications = await this.applicationRepo.find({
    //             where: { course: { course_id: courseId } },
    //             relations: ["candidate", "applicationReviews"],
    //         });

    //         return res.json(applications);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error fetching applications", error });
    //     }
    // }

    // // Method to update applications
    // async updateApplications(req: Request, res: Response) {
    //     const applicationId = parseInt(req.params.id);
    //     const { roleType, previousRoles, availability, skills, academicCredentials } = req.body;

    //     if (isNaN(applicationId)) {
    //         return res.status(400).json({ message: "Invalid application ID" });
    //     }

    //     try {
    //         const application = await this.applicationRepo.findOneBy({ application_id: applicationId });

    //         if (!application) {
    //             return res.status(404).json({ message: "Application not found" });
    //         }

    //         // Merge the new data into the application
    //         this.applicationRepo.merge(application, {
    //             role_type: roleType,
    //             previous_roles: previousRoles,
    //             availability: availability,
    //             skills: skills,
    //             academic_credentials: academicCredentials,
    //         });

    //         const updatedApplication = await this.applicationRepo.save(application);
    //         return res.json(updatedApplication);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error updating application", error });
    //     }
    // }

    // // Method to delete application
    // async deleteApplication(req: Request, res: Response) {
    //     const applicationId = parseInt(req.params.id);

    //     if (isNaN(applicationId)) {
    //         return res.status(400).json({ message: "Invalid application ID" });
    //     }

    //     try {
    //         const application = await this.applicationRepo.findOneBy({ application_id: applicationId });

    //         if (!application) {
    //             return res.status(404).json({ message: "Application not found" });
    //         }

    //         await this.applicationRepo.remove(application);
    //         return res.json({ message: "Application deleted successfully" });
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error deleting application", error });
    //     }
    // }

    // // Method to get application reviews
    // async getApplicationReviews(req: Request, res: Response) {
    //     const applicationId = parseInt(req.params.id);

    //     if (isNaN(applicationId)) {
    //         return res.status(400).json({ message: "Invalid application ID" });
    //     }

    //     try {
    //         const reviews = await this.reviewRepo.find({
    //             where: { application: { application_id: applicationId } },
    //             relations: ["lecturer"],
    //         });

    //         return res.json(reviews);
    //     } catch (error) {
    //         return res.status(500).json({ message: "Error fetching application reviews", error });
    //     }
    // }
}
