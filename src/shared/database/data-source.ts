import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../config/env";
import { entities } from "./entities";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: env.DB_SYNCHRONIZE,
  logging: env.DB_LOGGING || env.NODE_ENV === "development",
  entities,
  migrations: ["src/shared/database/migrations/*.ts", "dist/shared/database/migrations/*.js"],
});
