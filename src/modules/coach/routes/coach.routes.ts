import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { coachController } from "../controller/coach.controller";
import { coachMessageSchema } from "../dto/coach.dto";

export const coachRouter = Router();

coachRouter.use(requireAuth);

coachRouter.post(
  "/messages",
  validateRequest(coachMessageSchema),
  asyncHandler(coachController.message.bind(coachController))
);
