import { Router } from "express";
import { CourseController } from "../controller/CourseController";

const router = Router();
const courseController = new CourseController();

// Course routes
router.get("/", (req, res) => courseController.getAllCourses(req, res));
// router.get('/:id', courseController.getCourseById);
// router.post('/', courseController.createCourse);
// router.put('/:id', courseController.updateCourse);
// router.delete('/:id', courseController.deleteCourse);
// router.get('/courses/lecturer/:lecturerId', courseController.getCourseByLecturer);

export default router;
