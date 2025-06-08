import { Router } from "express";
import { CourseController } from "../controller/CourseController";

const router = Router();
const courseController = new CourseController();

// Course routes
router.get("/", (req, res) => courseController.getAllCourses(req, res));


export default router;
