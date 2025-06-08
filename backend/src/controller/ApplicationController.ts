import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Candidate } from "../entity/Candidate";
import { ApplicationReview } from "../entity/ApplicationReview";
import { Course } from "../entity/Course";
import { Application } from "../entity/Application";
import { CandidateType } from "../enums/CandidateType";  

export class ApplicationController {
    // initialise repo instances
    private applicationRepo = AppDataSource.getRepository(Application);
    private candidateRepo = AppDataSource.getRepository(Candidate);
    private courseRepo = AppDataSource.getRepository(Course);
    private reviewRepo = AppDataSource.getRepository(ApplicationReview);

    async getCandidateFromUser(userId: number) {
        const candidate = await this.candidateRepo.findOne({
            where: { user: { user_id: userId } },
        });

        if (!candidate) {
            throw new Error("Candidate not found for the provided user_id");
        }
        return candidate;
    }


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
                const candidate = await this.getCandidateFromUser(user_id);
                const course = await this.courseRepo.findOne({
                    where: { course_code: selectedCourse }, 
                });

                if (!course) {
                    return res.status(404).json({ message: "Course not found" });
                }
                const application = this.applicationRepo.create({
                    role_type: selectedRole as CandidateType, 
                    previous_roles: previousRoles,
                    availability: availability,
                    skills: skills,
                    academic_credentials: selectedAcademicCredentials,
                    candidate: candidate,  
                    course: course,  
                });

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
                    "candidate",        
                    "candidate.user",   
                    "course",          
                    "applicationReviews",  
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
}
