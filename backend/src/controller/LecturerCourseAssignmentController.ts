import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Lecturer } from "../entity/Lecturer";
import { Course } from "../entity/Course";

export class LecturerCourseAssignmentController {
    private lecturerRepo = AppDataSource.getRepository(Lecturer);
    private courseRepo = AppDataSource.getRepository(Course);

    async assignLecturerToCourse(req: Request, res: Response) {
        const { lecturerId, courseId } = req.body;

        if (!lecturerId || !courseId) {
            return res.status(400).json({ message: "Missing lecturer ID or course ID" });
        }

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: lecturerId },
                relations: ["courses"]
            });
            const course = await this.courseRepo.findOneBy({ course_id: courseId });

            if (!lecturer || !course) {
                return res.status(404).json({ message: "Lecturer or course not found" });
            }

            // check if already assigned
            if (lecturer.courses.some(c => c.course_id === courseId)) {
                return res.status(400).json({ message: "Lecturer already assigned to this course" });
            }

            lecturer.courses.push(course);
            await this.lecturerRepo.save(lecturer);

            return res.status(200).json({ message: "Lecturer assigned successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Error assigning lecturer to course", error });
        }
    }

    async removeLecturerFromCourse(req: Request, res: Response) {
        const { lecturerId, courseId } = req.params;

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: parseInt(lecturerId) },
                relations: ["courses"]
            });

            if (!lecturer) {
                return res.status(404).json({ message: "Lecturer not found" });
            }

            lecturer.courses = lecturer.courses.filter(
                course => course.course_id !== parseInt(courseId)
            );

            await this.lecturerRepo.save(lecturer);
            return res.status(200).json({ message: "Assignment removed successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Error removing assignment", error });
        }
    }

    async getLecturerAssignments(req: Request, res: Response) {
        const { lecturerId } = req.params;

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: parseInt(lecturerId) },
                relations: ["courses"]
            });

            if (!lecturer) {
                return res.status(404).json({ message: "Lecturer not found" });
            }

            return res.json(lecturer.courses);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching assignments", error });
        }
    }

    async getCourseAssignments(req: Request, res: Response) {
        const { courseId } = req.params;

        try {
            const course = await this.courseRepo.findOne({
                where: { course_id: parseInt(courseId) },
                relations: ["lecturers"]
            });

            if (!course) {
                return res.status(404).json({ message: "Course not found" });
            }

            return res.json(course.lecturers);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching course assignments", error });
        }
    }

    async bulkAssignments(req: Request, res: Response) {
        const { lecturerId, courseIds } = req.body;

        if (!lecturerId || !courseIds || !Array.isArray(courseIds)) {
            return res.status(400).json({ message: "Invalid request data" });
        }

        try {
            const lecturer = await this.lecturerRepo.findOne({
                where: { lecturer_id: lecturerId },
                relations: ["courses"]
            });

            if (!lecturer) {
                return res.status(404).json({ message: "Lecturer not found" });
            }

            const coursesToAssign = await this.courseRepo.findByIds(courseIds);
            
            // filter out already assigned courses
            const newCourses = coursesToAssign.filter(course => 
                !lecturer.courses.some(c => c.course_id === course.course_id)
            );

            lecturer.courses.push(...newCourses);
            await this.lecturerRepo.save(lecturer);

            return res.status(200).json({
                message: "Bulk assignment completed",
                assignedCourses: newCourses.length
            });
        } catch (error) {
            return res.status(500).json({ message: "Error performing bulk assignments", error });
        }
    }
}
