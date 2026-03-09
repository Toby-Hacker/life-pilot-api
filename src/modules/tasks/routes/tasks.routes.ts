import { Router } from "express";
import { requireAuth } from "../../../shared/middleware/auth.middleware";
import { validateRequest } from "../../../shared/middleware/validate.middleware";
import { asyncHandler } from "../../../shared/utils/async-handler";
import { tasksController } from "../controller/tasks.controller";
import { createTaskSchema, listTasksSchema, taskIdSchema, updateTaskSchema } from "../dto/tasks.dto";

export const tasksRouter = Router();

tasksRouter.use(requireAuth);

tasksRouter.get("/", validateRequest(listTasksSchema), asyncHandler(tasksController.list.bind(tasksController)));
tasksRouter.post("/", validateRequest(createTaskSchema), asyncHandler(tasksController.create.bind(tasksController)));
tasksRouter.put("/:id", validateRequest(updateTaskSchema), asyncHandler(tasksController.update.bind(tasksController)));
tasksRouter.post("/:id/complete", validateRequest(taskIdSchema), asyncHandler(tasksController.complete.bind(tasksController)));
tasksRouter.post("/:id/block", validateRequest(taskIdSchema), asyncHandler(tasksController.block.bind(tasksController)));
tasksRouter.delete("/:id", validateRequest(taskIdSchema), asyncHandler(tasksController.remove.bind(tasksController)));
