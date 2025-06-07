import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Course } from "../entity/Course";
import { Lecturer } from "../entity/Lecturer";
import { Application } from "../entity/Application";

export class CourseController {
    // initialise repo instances
    private courseRepo = AppDataSource.getRepository(Course);
    private lecturerRepo = AppDataSource.getRepository(Lecturer);
    private applicationRepo = AppDataSource.getRepository(Application);

    async getAllCourses(req: Request, res: Response) {
        try {
            const courses = await this.courseRepo.find();
            return res.json(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ message: "Error fetching courses", error });
        }
    }
    

    // async getCourseById(req: Request, res: Response) {
    //     try {
    //         const courseId = parseInt(req.params.id);
            
    //         // validate id parameter
    //         if (isNaN(courseId)) {
    //             return res.status(400).json({ message: "Invalid course ID" });
    //         }

    //         const course = await this.courseRepo.findOne({
    //             where: { course_id: courseId },
    //             relations: ["lecturers", "applications"]
    //         });

    //         if (!course) {
    //             return res.status(404).json({ message: "Course not found" });
    //         }
            
    //         return res.json(course);
    //     } catch (error) {
    //         console.error('Error fetching course:', error);
    //         return res.status(500).json({ message: "Error fetching course", error });
    //     }
    // }

    // async createCourse(req: Request, res: Response) {
    //     const { course_code, name, semester, lecturer_ids } = req.body;

    //     // basic validation
    //     if (!course_code || !name || !semester) {
    //         return res.status(400).json({ 
    //             message: "Missing required fields: course_code, name, and semester are required" 
    //         });
    //     }

    //     try {
    //         // check if course already exists
    //         const existingCourse = await this.courseRepo.findOneBy({ course_code });
    //         if (existingCourse) {
    //             return res.status(409).json({ message: "Course with this code already exists" });
    //         }

    //         const course = this.courseRepo.create({
    //             course_code,
    //             name,
    //             semester
    //         });

    //         // handle lecturer assignment
    //         if (lecturer_ids && lecturer_ids.length > 0) {
    //             const validLecturerIds = lecturer_ids.filter((id: any) => !isNaN(parseInt(id)));
                
    //             if (validLecturerIds.length !== lecturer_ids.length) {
    //                 return res.status(400).json({ message: "Invalid lecturer IDs provided" });
    //             }

    //             const lecturers = await this.lecturerRepo.findBy({
    //                 lecturer_id: validLecturerIds.map((id: any) => parseInt(id))
    //             });
                
    //             if (lecturers.length !== validLecturerIds.length) {
    //                 return res.status(400).json({ message: "One or more lecturers not found" });
    //             }
                
    //             course.lecturers = lecturers;
    //         }

    //         const savedCourse = await this.courseRepo.save(course);
            
    //         // return course with relations populated
    //         const courseWithRelations = await this.courseRepo.findOne({
    //             where: { course_id: savedCourse.course_id },
    //             relations: ["lecturers"]
    //         });
            
    //         return res.status(201).json(courseWithRelations);
    //     } catch (error) {
    //         console.error('Error creating course:', error);
    //         return res.status(500).json({ message: "Error creating course", error });
    //     }
    // }

    // async updateCourse(req: Request, res: Response) {
    //     try {
    //         const courseId = parseInt(req.params.id);
            
    //         if (isNaN(courseId)) {
    //             return res.status(400).json({ message: "Invalid course ID" });
    //         }

    //         const course = await this.courseRepo.findOne({
    //             where: { course_id: courseId },
    //             relations: ["lecturers"] 
    //         });

    //         if (!course) {
    //             return res.status(404).json({ message: "Course not found" });
    //         }

    //         const { lecturer_ids, ...courseData } = req.body;

    //         this.courseRepo.merge(course, courseData);

    //         // handle lecturer updates if provided
    //         if (lecturer_ids !== undefined) {
    //             if (lecturer_ids.length > 0) {
    //                 const validLecturerIds = lecturer_ids.filter((id: any) => !isNaN(parseInt(id)));
                    
    //                 if (validLecturerIds.length !== lecturer_ids.length) {
    //                     return res.status(400).json({ message: "Invalid lecturer IDs provided" });
    //                 }

    //                 const lecturers = await this.lecturerRepo.findBy({
    //                     lecturer_id: validLecturerIds.map((id: any) => parseInt(id))
    //                 });
                    
    //                 if (lecturers.length !== validLecturerIds.length) {
    //                     return res.status(400).json({ message: "One or more lecturers not found" });
    //                 }
                    
    //                 course.lecturers = lecturers;
    //             } else {
    //                 course.lecturers = [];
    //             }
    //         }

    //         const savedCourse = await this.courseRepo.save(course);
            
    //         // return updated course with relations
    //         const updatedCourse = await this.courseRepo.findOne({
    //             where: { course_id: savedCourse.course_id },
    //             relations: ["lecturers"]
    //         });
            
    //         return res.json(updatedCourse);
    //     } catch (error) {
    //         console.error('Error updating course:', error);
    //         return res.status(500).json({ message: "Error updating course", error });
    //     }
    // }

    // async deleteCourse(req: Request, res: Response) {
    //     try {
    //         const courseId = parseInt(req.params.id);
            
    //         if (isNaN(courseId)) {
    //             return res.status(400).json({ message: "Invalid course ID" });
    //         }

    //         const course = await this.courseRepo.findOne({
    //             where: { course_id: courseId },
    //             relations: ["applications"] 
    //         });

    //         if (!course) {
    //             return res.status(404).json({ message: "Course not found" });
    //         }

    //         // check if course has applications before deletion
    //         if (course.applications && course.applications.length > 0) {
    //             return res.status(400).json({ 
    //                 message: "Cannot delete course with existing applications. Please remove applications first." 
    //             });
    //         }

    //         await this.courseRepo.remove(course);
    //         return res.json({ message: "Course deleted successfully" });
    //     } catch (error) {
    //         console.error('Error deleting course:', error);
    //         return res.status(500).json({ message: "Error deleting course", error });
    //     }
    // }

    // async getCourseByLecturer(req: Request, res: Response) {
    //     try {
    //         const lecturerId = parseInt(req.params.lecturerId);
            
    //         if (isNaN(lecturerId)) {
    //             return res.status(400).json({ message: "Invalid lecturer ID" });
    //         }

    //         // check if lecturer exists
    //         const lecturer = await this.lecturerRepo.findOne({
    //             where: { lecturer_id: lecturerId }
    //         });

    //         if (!lecturer) {
    //             return res.status(404).json({ message: "Lecturer not found" });
    //         }

    //         // find all courses assigned to the lecturer
    //         const courses = await this.courseRepo
    //             .createQueryBuilder("course")
    //             .innerJoinAndSelect("course.lecturers", "lecturer")
    //             .where("lecturer.lecturer_id = :lecturerId", { lecturerId })
    //             .getMany();

    //         if (!courses || courses.length === 0) {
    //             return res.status(404).json({ message: "No courses found for this lecturer" });
    //         }

    //         return res.json(courses);
    //     } catch (error) {
    //         console.error('Error fetching courses by lecturer:', error);
    //         return res.status(500).json({ message: "Error fetching courses", error });
    //     }
    // }
}