import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Course } from "../entity/Course";


export class CourseController {
    // initialise repo instances
    private courseRepo = AppDataSource.getRepository(Course);
    async getAllCourses(req: Request, res: Response) {
        try {
            const courses = await this.courseRepo.find();
            return res.json(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ message: "Error fetching courses", error });
        }
    }
}