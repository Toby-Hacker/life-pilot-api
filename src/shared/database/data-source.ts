import "reflect-metadata";
import path from "path";
import pg from "pg";
import { DataSource } from "typeorm";
import { env } from "../config/env";
import { entities } from "./entities";

export const AppDataSource = new DataSource({
  type: "postgres",
  driver: pg,
  url: env.DATABASE_URL,
  synchronize: env.DB_SYNCHRONIZE,
  logging: env.DB_LOGGING || env.NODE_ENV === "development",
  logger: "debug",
  entities,
  migrations: [path.join(__dirname, "migrations/*.{ts,js}")],
});
