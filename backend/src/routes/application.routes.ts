import { Router } from "express";
import { ApplicationController } from "../controller/ApplicationController";

const router = Router();
const applicationController = new ApplicationController();

// Course routes
router.get("/", (req, res) => applicationController.getAll(req, res))
router.post("/create", (req, res) => applicationController.createApplication(req, res));
// router.get('/:id', courseController.getCourseById);
// router.post('/', courseController.createCourse);
// router.put('/:id', courseController.updateCourse);
// router.delete('/:id', courseController.deleteCourse);
// router.get('/courses/lecturer/:lecturerId', courseController.getCourseByLecturer);

export default router;
