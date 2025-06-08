import { Request, response, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import * as argon2 from "argon2";
import { Admin } from "../entity/Admin";
import { Candidate } from "../entity/Candidate";
import { Lecturer } from "../entity/Lecturer";

export class UserController {

    // Initialize repo instances
    private userRepo = AppDataSource.getRepository(User);
    private adminRepo = AppDataSource.getRepository(Admin);
    private candidateRepo = AppDataSource.getRepository(Candidate);
    private lecturerRepo = AppDataSource.getRepository(Lecturer);

    // Temp helper function to insert user data (and hashed passwords)
    async insertDummyData (req: Request) {
        const {username, password, email, roleType} = req.body
        const trimmedPassword = password.trim();
        let password_hashed = null;
        try {
            password_hashed = await argon2.hash(trimmedPassword);
        } catch (error) {
            throw new Error("Error hashing password");
        }
        const user = this.userRepo.create({username, password_hashed, email});
        try {
            const savedUser = await this.userRepo.save(user);

            let role = null;
            console.log(roleType)
            if (roleType === "Admin") {
                const admin = this.adminRepo.create({user: savedUser});
                role = await this.adminRepo.save(admin);
            }
            else if (roleType === "Candidate") {
                const candidate = this.candidateRepo.create({user: savedUser});
                role = await this.candidateRepo.save(candidate);
            }
            else if (roleType === "Lecturer") {
                const lecturer = this.lecturerRepo.create({user : savedUser});
                role = await this.lecturerRepo.save(lecturer);
            }
            return savedUser;
        } catch (error) {
            throw new Error("Error creating user");
        }
    }

    //TEMP CODE TO INSERT USERS -------------------------------------------------------------------------------------------
    // Go to localhost:3001/api/insertdummydata and it will auto insert users , MAKE SURE YOU DROP ALL TABLES FIRST
    async insertUserData (req: Request, res: Response) {
        // const dummyUsers = [
        //     { email: 'test@test.com', password: 'Test123!', name: 'dev', roleType: "Admin" },
        //     { email: 'johnsmith@teachteam.com', password: 'JohnSmith12@', name: 'John Smith', roleType: "Candidate" },
        //     { email: 'janegold@teachteam.com', password: 'JaneGold12@', name: 'Jane Gold', roleType: "Candidate" },
        //     { email: 'markgrayson@teachteam.com', password: 'MarkGrayson12@', name: 'Mark Grayson', roleType: "Lecturer" },
        //     { email: 'rizzler@teachteam.com', password: 'RizzLer12@', name: 'Rizz Ler', roleType: "Lecturer" }
        // ];
        const dummyUsers = [
            { username: 'admin', password: 'admin', email: 'admin@admin.com', roleType: "Admin" },
            { username: 'JohnSmith12', password: 'JohnSmith12@', email: 'johnsmith@teachteam.com', roleType: "Candidate" },
            { username: 'JaneGold12', password: 'JaneGold12@', email: 'janegold@teachteam.com', roleType: "Candidate" },
            { username: 'BobJohnson12', password: 'BobJohnson12@', email: 'bobjohnson@teachteam.com', roleType: "Candidate" },
            { username: 'MarkGrayson12', password: 'MarkGrayson12@', email: 'markgrayson@teachteam.com', roleType: "Lecturer" },
            { username: 'RizzLer12', password: 'RizzLer12@', email: 'rizzler@teachteam.com', roleType: "Lecturer" }
        ];
        for (const userData of dummyUsers) {
            try {
                await this.insertDummyData({ body: userData } as Request);
            } catch (error) {
                return res.status(500).json({ message: "Error inserting dummy users", error });
            }
        }

        const users = await this.userRepo.find();
        return res.json(users);
    }
    // --------------------------------------------------------------------------------------------------------------------

    async getAll(req: Request, res: Response) {
        const users = await this.userRepo.find();
        return res.json(users);
    }

    // Get user role, id  and is_blocked only (for authcontext)
    async getOne(req: Request, res: Response) {
        try {
            const { userRole, user_id, is_blocked, username, lecturer_id} = await this.getUserRole(req);
            res.json({userRole, user_id, is_blocked, username, lecturer_id})
        } catch (error) {
            console.error("Error in getUserDTO:", error);
            return res.status(500).json({ message: "Error getting user role." });
        }
    }

    // Get user username, name, email, role and join_date only (for profile)
    async getProfileDTO(req: Request, res: Response) {
        try {
            const userId = parseInt(req.params.id);
            if (isNaN(userId)) {
                return res.status(400).json({ message: "Invalid User ID provided." });
            }

            // Call getUserRole to get the role; it now correctly uses the validated userId
            const { userRole } = await this.getUserRole(req);

            const user = await this.userRepo.findOneBy({user_id: userId})
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.json({user_id: userId, username: user.username, email: user.email, joinDate: user.join_date, userRole})

        } catch (error) {
            console.error("Error in getProfileDTO:", error);
            return res.status(500).json({ message: "Error getting user profile", error });
        }
    }

    // Helper function to find user role
    async getUserRole(req: Request) {
        const userId = parseInt(req.params.id);
        if (isNaN(userId)) {
            throw new Error("Invalid User ID provided to getUserRole.");
        }

        const user = await this.userRepo.findOne({
            where: { user_id: userId },
            relations: ["admin", "lecturer", "candidate"]
        });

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
        if (user.lecturer) {
            return { userRole, user_id: user.user_id, is_blocked: user.is_blocked, username: user.username, lecturer_id: user.lecturer.lecturer_id };
        } else {
            return { userRole, user_id: user.user_id, is_blocked: user.is_blocked, username: user.username };
        }
    }

    async createUser (req: Request, res: Response) {
    // async createUser (req: Request) {
        const {username, password, email, roleType} = req.body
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
        const user = this.userRepo.create({username, password_hashed, email});

        try {
            const savedUser = await this.userRepo.save(user);

            let role = null;
            if (roleType === "Admin") {
                const admin = this.adminRepo.create({user: savedUser});
                role = await this.adminRepo.save(admin);
            }
            else if (roleType === "Candidate") {
                const candidate = this.candidateRepo.create({user: savedUser});
                role = await this.candidateRepo.save(candidate);
            }
            else if (roleType === "Lecturer") {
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
        const {username, password} = req.body;
        // verify email exists
        const user = await this.userRepo.findOne({ where: { username } });
        if (!user) {
            return res.json({ message: "Invalid username" });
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