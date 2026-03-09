import { Router } from "express";
import { authController } from "../controller/auth.controller";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { loginSchema, registerSchema } from "../dto/auth.dto";
import { requireAuth } from "../../../shared/middleware/auth.middleware";

export const authRouter = Router();

authRouter.post("/register", validateRequest(registerSchema), asyncHandler(authController.register.bind(authController)));
authRouter.post("/login", validateRequest(loginSchema), asyncHandler(authController.login.bind(authController)));
authRouter.get("/me", requireAuth, asyncHandler(authController.me.bind(authController)));
authRouter.post("/logout", requireAuth, asyncHandler(authController.logout.bind(authController)));
