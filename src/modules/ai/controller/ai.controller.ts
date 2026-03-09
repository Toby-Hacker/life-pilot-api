import type { Request, Response } from "express";

export class AIController {
  health(_req: Request, res: Response): void {
    res.json({ status: "ok", module: "ai" });
  }
}

export const aiController = new AIController();
