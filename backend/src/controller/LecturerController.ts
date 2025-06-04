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

    async getLecturerById(req: Request, res: Response) {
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

    async getAssignedCourses(req: Request, res: Response) {
        const lecturerId = parseInt(req.params.id);

        if (isNaN(lecturerId)) {
            return res.status(400).json({ message: "Invalid lecturer ID" });
        }

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: lecturerId },
                relations: ["courses"]
            });

            if (!lecturer) {
                return res.status(404).json({ message: "Lecturer not found" });
            }

            return res.json(lecturer.courses);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching assigned courses", error });
        }
    }

    async getApplicationsForCourse(req: Request, res: Response) {
        const lecturerId = parseInt(req.params.lecturerId);
        const courseId = parseInt(req.params.courseId);

        if (isNaN(lecturerId) || isNaN(courseId)) {
            return res.status(400).json({ message: "Invalid lecturer ID or course ID" });
        }

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: lecturerId },
                relations: ["courses"]
            });

            if (!lecturer || !lecturer.courses.some(course => course.course_id === courseId)) {
                return res.status(403).json({ message: "Lecturer is not assigned to this course" });
            }

            const applications = await this.applicationReviewRepo.find({
                where: {
                    lecturer: { lecturer_id: lecturerId },
                    application: { course: { course_id: courseId } }
                },
                relations: ["application", "application.candidate", "application.course"]
            });

            return res.json(applications);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching applications", error });
        }
    }

    async filterApplications(req: Request, res: Response) {
        const lecturerId = parseInt(req.params.id);
        const { roleType, skills, availability } = req.query;

        if (isNaN(lecturerId)) {
            return res.status(400).json({ message: "Invalid lecturer ID" });
        }

        try {
            let queryBuilder = this.applicationReviewRepo
                .createQueryBuilder("review")
                .leftJoinAndSelect("review.application", "application")
                .leftJoinAndSelect("application.candidate", "candidate")
                .where("review.lecturer.lecturer_id = :lecturerId", { lecturerId });

            if (roleType) {
                queryBuilder.andWhere("application.role_type = :roleType", { roleType });
            }

            if (skills) {
                queryBuilder.andWhere("application.skills LIKE :skills", { skills: `%${skills}%` });
            }

            if (availability) {
                queryBuilder.andWhere("application.availability = :availability", { availability });
            }

            const filteredApplications = await queryBuilder.getMany();
            return res.json(filteredApplications);
        } catch (error) {
            return res.status(500).json({ message: "Error filtering applications", error });
        }
    }

}