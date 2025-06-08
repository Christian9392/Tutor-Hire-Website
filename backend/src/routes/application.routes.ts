import { Router } from "express";
import { ApplicationController } from "../controller/ApplicationController";
import { validateDto } from "../middlewares/validate";
import { CreateApplicationDTO } from "../dtos/create-application.dto";

const router = Router();
const applicationController = new ApplicationController();

// Course routes
router.get("/", (req, res) => applicationController.getAll(req, res))
router.post("/create", validateDto(CreateApplicationDTO), (req, res) => applicationController.createApplication(req, res));


export default router;
