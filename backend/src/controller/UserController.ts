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

    async insertDummy(request: Request, response: Response) {
    await AppDataSource.query(`
      INSERT INTO user (username, password, name, email, join_date)
      VALUES ('dummyuser', '1234', 'Dummy User', 'dummy@example.com', '2024-01-01');
    `);

    return response.send("Dummy user inserted");
  }

}