import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "src/entity/User";
import { Application } from "src/entity/Application";

export class CandidateController {
    // initialise repo instances
    private userRepo = AppDataSource.getRepository(User);
    private applicationRepo = AppDataSource.getRepository(Application);
    
    async getAllCandidates(req: Request, res: Response) {
        try {
            const candidates = await this.userRepo.find({
                where: { candidate: { user: { user_id: 1 } } },
                relations: ["candidate", "candidate.applications"]
            });
            return res.json(candidates);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching candidates", error });
        }
    }

    async getOne(req: Request, res: Response) {
        const candidateId = parseInt(req.params.id);

        if (isNaN(candidateId)) {
            return res.status(400).json({ message: "Invalid candidate ID" });
        }
        try {
            const candidate = await this.userRepo.findOne({
                where: { user_id: candidateId },
                relations: ["candidate", "candidate.applications"]
            });

            if (!candidate) {
                return res.status(404).json({ message: "Candidate not found" });
            }

            return res.json(candidate);
        }
        catch (error) {
            return res.status(500).json({ message: "Error fetching candidate", error });
        }
    }

    
}