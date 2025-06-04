import { Request, response, Response } from "express";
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

    // Temp helper function to insert user data (and hashed passwords)
    async insertDummyData (req: Request) {
        const {name, email, password, roleType} = req.body
         const trimmedPassword = password.trim(); 
        let password_hashed = null;
        try {
            password_hashed = await argon2.hash(trimmedPassword);
        } catch (error) {
            throw new Error("Error hashing password");
        }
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
            return savedUser;
        } catch (error) {
            throw new Error("Error creating user");
        }
    }

    async getAll(req: Request, res: Response) {


        //TEMP CODE TO INSERT USERS ------------------------------------------------------
        // Go to localhost:3001/api/user and it will auto insert users when you uncomment this, MAKE SURE YOU DROP ALL TABLES FIRST
        // const dummyUsers = [
        //     { email: 'test@test.com', password: 'Test123!', name: 'dev', roleType: RoleType.ADMIN },
        //     { email: 'johnsmith@teachteam.com', password: 'JohnSmith12@', name: 'John Smith', roleType: RoleType.CANDIDATE },
        //     { email: 'janegold@teachteam.com', password: 'JaneGold12@', name: 'Jane Gold', roleType: RoleType.CANDIDATE },
        //     { email: 'markgrayson@teachteam.com', password: 'MarkGrayson12@', name: 'Mark Grayson', roleType: RoleType.LECTURER },
        //     { email: 'rizzler@teachteam.com', password: 'RizzLer12@', name: 'Rizz Ler', roleType: RoleType.LECTURER }
        // ];
        // for (const userData of dummyUsers) {
        //     try {
        //         await this.insertDummyData({ body: userData } as Request);
        //     } catch (error) {
        //         return res.status(500).json({ message: "Error inserting dummy users", error });
        //     }
        // }
        // --------------------------------------------------------------------------------
        
        const users = await this.userRepo.find();
        return res.json(users);
    }

    // Get one user
    async getOne(req: Request, res: Response) {
        const user = await this.userRepo.findOneBy({user_id: parseInt(req.params.id)})
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        res.json(user);
    }

    // Get user role and id only (for authcontext)
    async getUserDTO(req: Request, res: Response) {
        try {
            const { userRole, user_id} = await this.getUserRole(req);
            res.json({userRole, user_id})
        } catch (error) {
            return res.status(500).json({ message: "Error getting user role", error });
        }
    }

    // Get user name, email, role and join_date only (for profile)
    async getProfileDTO(req: Request, res: Response) {
        try {
            const { userRole, user_id } = await this.getUserRole(req);

            const user = await this.userRepo.findOneBy({user_id: parseInt(req.params.id)})
            if (!user) {
                return res.status(404).json({ message: "user not found" });
            }

            res.json({name: user.name, email: user.email, joinDate: user.join_date, userRole})

        } catch (error) {
            return res.status(500).json({ message: "Error getting user role", error });
        }
    }

    // Helper function to find user role
    async getUserRole(req: Request) {
        const user = await this.userRepo.findOne({
            where: { user_id: parseInt(req.params.id) },
            relations: ["admin", "lecturer", "candidate"]});

        if (!user) {
            throw new Error("User not found");
        }

        let userRole = null;
        if (user.admin) {
            userRole = "Admin";
        } else if (user.lecturer) {
            userRole = "Lecturer";
        } else if (user.candidate) {
            userRole = "Candidate";
        }
        return { userRole, user_id: user.user_id }; 
    }

    async createUser (req: Request, res: Response) {
    // async createUser (req: Request) {
        const {name, email, password, roleType} = req.body
        const trimmedPassword = password.trim(); 

        // Hash the password
        let password_hashed = null;
        try {
            password_hashed = await argon2.hash(trimmedPassword);
        } catch (error) {
            return res.status(500).json({message: "Error hashing password", error})
            // throw new Error("Error hashing password");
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
            // return savedUser;
        } catch (error) {
            return res.status(500).json({message: "Error creating user", error})
            // throw new Error("Error creating user");
        }
    }

    async authenticateUser(req: Request, res: Response) {
        const {email, password} = req.body;
        // verify email exists
        const user = await this.userRepo.findOne({ where: { email } });
        if (!user) {
            return res.json({ message: "Invalid email" });
        }

        //trim password
        const passwordTrimmed = password.trim();  
        try {
            if (await argon2.verify(user.password_hashed, passwordTrimmed)) {
                return res.json({userId: user.user_id})
            }
            else {
                return res.json({ message: "Invalid Password" });
            }
        } catch (error) {
            console.log("Error authenticating user", error);
        }
    }

}