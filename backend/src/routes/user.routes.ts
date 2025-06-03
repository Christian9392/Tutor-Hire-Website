import { Router } from "express";
import { UserController } from "../controller/UserController";

const router = Router();
const userController = new UserController();

router.get("/", (req, res) => userController.getAll(req, res));
router.get("/:id", (req, res) => userController.getOne(req, res));

router.get("/:id/DTO", (req, res) => userController.getUserDTO(req, res));

router.post("/create", (req, res) =>  userController.createUser(req, res))
// router.post("/create", (req) =>  userController.createUser(req))
router.post("/sign-in", (req, res) => userController.authenticateUser(req, res));


export default router;
