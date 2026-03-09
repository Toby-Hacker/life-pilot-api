import type { Request, Response } from "express";
import { reviewsService } from "../service/reviews.service";

export class ReviewsController {
  async generateWeekly(req: Request, res: Response): Promise<void> {
    const review = await reviewsService.generateWeeklyReview(req.user!.userId, req.body.weekStart);
    res.status(201).json(review);
  }
}

export const reviewsController = new ReviewsController();
