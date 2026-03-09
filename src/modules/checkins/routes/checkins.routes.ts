import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { checkinsController } from "../controller/checkins.controller";
import { checkinDateSchema, createCheckinSchema } from "../dto/checkins.dto";

export const checkinsRouter = Router();

checkinsRouter.use(requireAuth);

checkinsRouter.post("/", validateRequest(createCheckinSchema), asyncHandler(checkinsController.create.bind(checkinsController)));
checkinsRouter.get("/:date", validateRequest(checkinDateSchema), asyncHandler(checkinsController.getByDate.bind(checkinsController)));
