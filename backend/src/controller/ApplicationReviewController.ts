import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Candidate } from "../entity/Candidate";
import { ApplicationReview } from "../entity/ApplicationReview";
import { Course } from "../entity/Course";
import { Application } from "../entity/Application";
import { CandidateType } from "../enums/CandidateType";  // Import CandidateType enum

export class ApplicationReviewController {
    // initialise repo instances
    private applicationReviewRepo = AppDataSource.getRepository(ApplicationReview);


    async getOne(req: Request, res: Response) {
    const applicationReview = await this.applicationReviewRepo.findOneBy({
      application_review_id: parseInt(req.params.id),
    });

    if (!applicationReview) {
      return res.status(404).json({ message: "ApplicationReview not found" });
    }

    res.json(applicationReview);
  }


  async delete(req: Request, res: Response) {
    const applicationReview = await this.applicationReviewRepo.findOneBy({
      application_review_id: parseInt(req.params.id),
    });

    if (!applicationReview) {
      return res.status(404).json({ message: "ApplicationReview not found" });
    }

    await this.applicationReviewRepo.remove(applicationReview);

    res.json({ message: "ApplicationReview deleted" });
  }

  async update(req: Request, res: Response) {
    let applicationReview = await this.applicationReviewRepo.findOneBy({
      application_review_id: parseInt(req.params.id),
    });

    if (!applicationReview) {
      return res.status(404).json({ message: "applicationReview not found" });
    }

    this.applicationReviewRepo.merge(applicationReview, req.body);

    try {
      await this.applicationReviewRepo.save(applicationReview);
    } catch (error) {
      return res.status(500).json({ message: "Error saving applicationReview", error });
    }


    res.json(applicationReview);
  }

async create(req: Request, res: Response) {
  try {
    const {
      comment,
      ranking,
      selected,
      lecturer_id,
      application_id,
    } = req.body;

    const review = this.applicationReviewRepo.create({
      comment,
      ranking,
      selected,
      lecturer: { lecturer_id: parseInt(lecturer_id) },
      application: { application_id: parseInt(application_id) },
    });

    const savedReview = await this.applicationReviewRepo.save(review);
    res.status(201).json(savedReview);
  } catch (error) {
    console.error("Error saving applicationReview:", error);
    res.status(500).json({ message: "Error saving applicationReview", error });
  }
}


}
