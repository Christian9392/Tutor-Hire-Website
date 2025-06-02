import { Router } from "express";
import { UserController } from "../controller/UserController";

const router = Router();
const userController = new UserController();

router.get("/", (req, res) => userController.getAll(req, res));

export default router;
