import { Router } from "express";
import { UserController } from "../controller/UserController";

const router = Router();
const userController = new UserController();

router.get("/", (req, res) => userController.getAll(req, res));
router.post("/seed", (req, res) => userController.insertDummy(req, res));
router.get("/seed", (req, res) => userController.insertDummy(req, res));


export default router;
