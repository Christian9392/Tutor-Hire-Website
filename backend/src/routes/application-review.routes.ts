import { Router } from "express";
import { ApplicationReviewController } from "../controller/ApplicationReviewController";

const router = Router();
const applicationReviewController = new ApplicationReviewController();

// Course routes
router.get("/:id", (req, res) => applicationReviewController.getOne(req, res));
router.delete("/:id", (req, res) => applicationReviewController.delete(req, res));
router.put("/:id", (req, res) => applicationReviewController.update(req, res));
router.post("/", (req, res) => applicationReviewController.create(req, res));


export default router;
