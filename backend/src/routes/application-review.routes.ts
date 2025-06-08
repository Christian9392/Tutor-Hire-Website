import { Router } from "express";
import { ApplicationReviewController } from "../controller/ApplicationReviewController";
import { validateDto } from "../middlewares/validate";
import { UpdateApplicationReviewDTO } from "../dtos/update-application-review.dto";
import { CreateApplicationReviewDTO } from "../dtos/create-application-review.dto";

const router = Router();
const applicationReviewController = new ApplicationReviewController();

router.get("/:id", (req, res) => applicationReviewController.getOne(req, res));
router.delete("/:id", (req, res) => applicationReviewController.delete(req, res));
router.put("/:id", validateDto(UpdateApplicationReviewDTO), (req, res) => applicationReviewController.update(req, res));
router.post("/", validateDto(CreateApplicationReviewDTO), (req, res) => applicationReviewController.create(req, res));


export default router;
