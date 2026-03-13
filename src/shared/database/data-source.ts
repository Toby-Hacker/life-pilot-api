import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../config/env";
import { entities } from "./entities";

export const AppDataSource = new DataSource({
  type: "postgres",
  // url: env.DATABASE_URL,
  // synchronize: false,
  // logging: env.NODE_ENV === "development",
  entities,
  migrations: ["src/shared/database/migrations/*.ts", "dist/shared/database/migrations/*.js"],

  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "explotel",
  database: "life-pilot",
  logging: true,
  logger: "debug",
  synchronize: true,
});
