import { Router } from "express";
import { CourseController } from "../controller/CourseController";
import { CandidateController } from "../controller/CandidateController";

const router = Router();
const candidateController = new CandidateController();

// Course routes
// router.get("/getid", (req, res) => candidateController.getAllCandidates(req));
// router.get('/:id', courseController.getCourseById);
// router.post('/', courseController.createCourse);
// router.put('/:id', courseController.updateCourse);
// router.delete('/:id', courseController.deleteCourse);
// router.get('/courses/lecturer/:lecturerId', courseController.getCourseByLecturer);

export default router;
