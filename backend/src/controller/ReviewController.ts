import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Lecturer } from "../entity/Lecturer";
import { ApplicationReview } from "../entity/ApplicationReview";

export class ReviewController {
    // initialise repo instances
    private lecturerRepo = AppDataSource.getRepository(Lecturer);
    private applicationReviewRepo = AppDataSource.getRepository(ApplicationReview);
}