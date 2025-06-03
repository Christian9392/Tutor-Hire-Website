import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "src/entity/User";
import { Course } from "src/entity/Course";
import { ApplicationReview } from "src/entity/ApplicationReview";
import { Lecturer } from "src/entity/Lecturer";
import { parse } from "path";

export class LecturerController {
    // initiliase repo isntances
    private userRepo = AppDataSource.getRepository(User);
    private courseRepo = AppDataSource.getRepository(Course);
    private applicationReviewRepo = AppDataSource.getRepository(ApplicationReview);
    private lecturerRepo = AppDataSource.getRepository(Lecturer);

    async getAllLecturers(req: Request, res: Response) {
        try {
            const lecturers = await this.lecturerRepo.find({
                relations: ["user", "applicationReviews"]
            });
            return res.json(lecturers);
        } catch (error) {
            console.error('Error fetching lecturers:', error);
            return res.status(500).json({ message: "Error fetching lecturers", error });
        }
    }

    async getOne(req: Request, res: Response) {
        const lecturerId = parseInt(req.params.id);

        // validate id parameter
        if (isNaN(lecturerId)) {
            return res.status(400).json({ message: "Invalid lecturer ID" });
        }
        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: lecturerId },
                relations: ["user", "applicationReviews"]
            });

            if (!lecturer) {
                return res.status(404).json({ message: "Lecturer not found" });
            }

            return res.json(lecturer);
        }
        catch (error) {
            return res.status(500).json({ message: "Error fetching lecturer", error });
        }
    }
}