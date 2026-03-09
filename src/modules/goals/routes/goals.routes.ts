import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { goalsController } from "../controller/goals.controller";
import { createGoalSchema, goalIdSchema, updateGoalSchema } from "../dto/goals.dto";

export const goalsRouter = Router();

goalsRouter.use(requireAuth);

goalsRouter.get("/", asyncHandler(goalsController.list.bind(goalsController)));
goalsRouter.post("/", validateRequest(createGoalSchema), asyncHandler(goalsController.create.bind(goalsController)));
goalsRouter.get("/:id", validateRequest(goalIdSchema), asyncHandler(goalsController.getById.bind(goalsController)));
goalsRouter.put("/:id", validateRequest(updateGoalSchema), asyncHandler(goalsController.update.bind(goalsController)));
goalsRouter.delete("/:id", validateRequest(goalIdSchema), asyncHandler(goalsController.remove.bind(goalsController)));
goalsRouter.post(
  "/:id/breakdown",
  validateRequest(goalIdSchema),
  asyncHandler(goalsController.breakdown.bind(goalsController))
);
