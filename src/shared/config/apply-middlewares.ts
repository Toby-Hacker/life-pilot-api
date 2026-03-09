import cors from "cors";
import express, { type Application } from "express";

export const applyMiddlewares = (app: Application): void => {
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
};
