import type { Request, Response } from "express";
import { coachService } from "../service/coach.service";

export class CoachController {
  async message(req: Request, res: Response): Promise<void> {
    const response = await coachService.createMessage({
      userId: req.user!.userId,
      userMessage: req.body.userMessage
    });
    res.json(response);
  }
}

export const coachController = new CoachController();
