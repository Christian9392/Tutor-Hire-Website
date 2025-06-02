import { Router } from "express";
import { UserController } from "../controller/UserController";

const router = Router();
const userController = new UserController();

router.get("/", (req, res) => userController.getAll(req, res));
router.get("/:id", (req, res) => userController.getOne(req, res));

export default router;
