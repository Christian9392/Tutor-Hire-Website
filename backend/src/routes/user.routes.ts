import { Router } from "express";
import { UserController } from "../controller/UserController";

const router = Router();
const userController = new UserController();

router.get("/insertdummydata", (req, res) => userController.insertUserData(req, res));


router.get("/:id/DTO", (req, res) => userController.getUserDTO(req, res));

router.get("/profile/:id", (req, res) => userController.getProfileDTO(req, res))

router.get("/:id", (req, res) => userController.getOne(req, res));

router.post("/create", (req, res) =>  userController.createUser(req, res))

router.post("/sign-in", (req, res) => userController.authenticateUser(req, res));

router.get("/", (req, res) => userController.getAll(req, res));



export default router;
