import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import * as argon2 from "argon2";
import { Admin } from "../entity/Admin";
import { Candidate } from "../entity/Candidate";
import { Lecturer } from "../entity/Lecturer";
import { RoleType } from "../enums/RoleType";

export class UserController {
    
    // Initialize repo instances
    private userRepo = AppDataSource.getRepository(User);
    private adminRepo = AppDataSource.getRepository(Admin);
    private candidateRepo = AppDataSource.getRepository(Candidate);
    private lecturerRepo = AppDataSource.getRepository(Lecturer);

    async getAll(req: Request, res: Response) {
        const users = await this.userRepo.find();
        return res.json(users);
    }

    async getOne(req: Request, res: Response) {
        const user = await this.userRepo.findOneBy({user_id: parseInt(req.params.id)})
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        res.json(user);
    }

    async createUser (req: Request, res: Response) {
        const {email, password, name, roleType} = req.body

        // Hash the password
        let password_hashed = null;
        const argon2 = require('argon2');
        try {
            password_hashed = await argon2.hash(password);
        } catch (error) {
            return res.status(500).json({message: "Error hashing password", error})
        }

        // create user object and add foreign key
        const user = this.userRepo.create({email, password_hashed, name});

        try {
            const savedUser = await this.userRepo.save(user);

            let role = null;
            if (roleType === RoleType.ADMIN) {
                const admin = this.adminRepo.create({user: savedUser});
                role = await this.adminRepo.save(admin);
            }
            else if (roleType === RoleType.CANDIDATE) {
                const candidate = this.candidateRepo.create({user: savedUser});
                role = await this.candidateRepo.save(candidate);
            }
            else if (roleType === RoleType.LECTURER) {
                const lecturer = this.lecturerRepo.create({user : savedUser});
                role = await this.lecturerRepo.save(lecturer);
            }
            
            res.status(201).json(user)
        } catch (error) {
            return res.status(500).json({message: "Error creating user", error})
        }
    }

    async authenticateUser(req: Request, res: Response) {
        const {email, password} = req.body;
        const argon2 = require('argon2');

        // verify email exists
        const user = await this.userRepo.findOne({ where: { email } });
        if (!user) {
            return res.json({ message: "Invalid email" });
        }

        try {
            if (await argon2.verify(user.password_hashed, password)) {
                return res.json(user.user_id)
            }
            else {
                return res.json({ message: "Invalid Password" });
            }
        } catch (error) {
            console.log("Error authenticating user", error);
        }
    }

}