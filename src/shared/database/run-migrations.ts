import "reflect-metadata";
import { AppDataSource } from "./data-source";

const runMigrations = async (): Promise<void> => {
  await AppDataSource.initialize();

  const migrations = await AppDataSource.runMigrations();

  if (migrations.length === 0) {
    console.log("No pending migrations.");
  } else {
    console.log("Applied migrations:");
    for (const migration of migrations) {
      console.log(`- ${migration.name}`);
    }
  }

  await AppDataSource.destroy();
};

void runMigrations().catch(async (error) => {
  console.error("Migration run failed", error);
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(1);
});
