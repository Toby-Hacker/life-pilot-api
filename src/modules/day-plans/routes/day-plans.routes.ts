import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { dayPlansController } from "../controller/day-plans.controller";
import { dayPlanDateSchema, generateDayPlanSchema } from "../dto/day-plans.dto";

export const dayPlansRouter = Router();

dayPlansRouter.use(requireAuth);

dayPlansRouter.post(
  "/generate",
  validateRequest(generateDayPlanSchema),
  asyncHandler(dayPlansController.generate.bind(dayPlansController))
);

dayPlansRouter.get(
  "/:date",
  validateRequest(dayPlanDateSchema),
  asyncHandler(dayPlansController.getByDate.bind(dayPlansController))
);
