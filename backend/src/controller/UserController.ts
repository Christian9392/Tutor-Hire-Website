import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

export class UserController {
    
    // Initialize repo instances
    private userRepo = AppDataSource.getRepository(User);

    async getAll(req: Request, res: Response) {
        const users = await this.userRepo.find();
        return res.json(users);
    }

    async getOne(req: Request, res: Response) {
    const user = await this.userRepo.findOneBy({
      user_id: parseInt(req.params.id),
    });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.json(user);
  }
}