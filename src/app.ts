import express from "express";
import { applyMiddlewares } from "./shared/config/apply-middlewares";
import { errorHandler, notFoundHandler } from "./shared/middleware/error.middleware";
import { apiRouter } from "./routes";

export const createApp = () => {
  const app = express();

  applyMiddlewares(app);
  app.use("/api", apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
