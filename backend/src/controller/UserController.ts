import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

export class UserController {
    
    // Initialize repo instances
    private userRepo = AppDataSource.getRepository(User);

    async getAll(request: Request, response: Response) {
        const users = await this.userRepo.find();
        return response.json(users);
    }
}