import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { usersController } from "../controller/users.controller";
import { updateUserPreferencesSchema } from "../dto/users.dto";

export const usersRouter = Router();

usersRouter.use(requireAuth);

usersRouter.get("/me", asyncHandler(usersController.me.bind(usersController)));
usersRouter.put(
  "/preferences",
  validateRequest(updateUserPreferencesSchema),
  asyncHandler(usersController.updatePreferences.bind(usersController))
);
