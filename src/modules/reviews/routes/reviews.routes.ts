import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { reviewsController } from "../controller/reviews.controller";
import { generateWeeklyReviewSchema } from "../dto/reviews.dto";

export const reviewsRouter = Router();

reviewsRouter.use(requireAuth);

reviewsRouter.post(
  "/weekly/generate",
  validateRequest(generateWeeklyReviewSchema),
  asyncHandler(reviewsController.generateWeekly.bind(reviewsController))
);
