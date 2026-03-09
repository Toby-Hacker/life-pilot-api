import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { notificationsController } from "../controller/notifications.controller";
import { updateNotificationSettingsSchema } from "../dto/notifications.dto";

export const notificationsRouter = Router();

notificationsRouter.use(requireAuth);

notificationsRouter.get("/settings", notificationsController.getSettings.bind(notificationsController));
notificationsRouter.put(
  "/settings",
  validateRequest(updateNotificationSettingsSchema),
  notificationsController.updateSettings.bind(notificationsController)
);
