import type { Request, Response } from "express";
import { notificationsService } from "../service/notifications.service";

export class NotificationsController {
  getSettings(_req: Request, res: Response): void {
    res.json(notificationsService.getSettings());
  }

  updateSettings(req: Request, res: Response): void {
    res.json(notificationsService.updateSettings(req.body));
  }
}

export const notificationsController = new NotificationsController();
