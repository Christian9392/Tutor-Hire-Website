import { Router } from "express";
import { ApplicationReviewController } from "../controller/ApplicationReviewController";

const router = Router();
const applicationReviewController = new ApplicationReviewController();

// Course routes
router.get("/:id", (req, res) => applicationReviewController.getOne(req, res));
router.delete("/:id", (req, res) => applicationReviewController.delete(req, res));
router.put("/:id", (req, res) => applicationReviewController.update(req, res));
router.post("/", (req, res) => applicationReviewController.create(req, res));
// router.get("/", (req, res) => applicationController.getAll(req, res))
// router.post("/create", (req, res) => applicationController.createApplication(req, res));
// router.get("/:id", (req, res) => applicationController.getOne(req, res));
// router.get('/:id', courseController.getCourseById);
// router.post('/', courseController.createCourse);
// router.put('/:id', courseController.updateCourse);
// router.delete('/:id', courseController.deleteCourse);
// router.get('/courses/lecturer/:lecturerId', courseController.getCourseByLecturer);

export default router;
