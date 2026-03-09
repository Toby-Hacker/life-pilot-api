import { Router } from "express";
import { aiController } from "../controller/ai.controller";

export const aiRouter = Router();

aiRouter.get("/health", aiController.health.bind(aiController));
