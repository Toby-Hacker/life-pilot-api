import { Router } from "express";
import { aiRouter } from "./modules/ai/routes/ai.routes";
import { authRouter } from "./modules/auth/routes/auth.routes";
import { checkinsRouter } from "./modules/checkins/routes/checkins.routes";
import { coachRouter } from "./modules/coach/routes/coach.routes";
import { dayPlansRouter } from "./modules/day-plans/routes/day-plans.routes";
import { goalsRouter } from "./modules/goals/routes/goals.routes";
import { notificationsRouter } from "./modules/notifications/routes/notifications.routes";
import { reviewsRouter } from "./modules/reviews/routes/reviews.routes";
import { tasksRouter } from "./modules/tasks/routes/tasks.routes";
import { usersRouter } from "./modules/users/routes/users.routes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/goals", goalsRouter);
apiRouter.use("/tasks", tasksRouter);
apiRouter.use("/day-plans", dayPlansRouter);
apiRouter.use("/coach", coachRouter);
apiRouter.use("/checkins", checkinsRouter);
apiRouter.use("/reviews", reviewsRouter);
apiRouter.use("/notifications", notificationsRouter);
apiRouter.use("/ai", aiRouter);
