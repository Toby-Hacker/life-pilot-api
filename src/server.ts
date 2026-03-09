import { createApp } from "./app";
import { env } from "./shared/config/env";
import { AppDataSource } from "./shared/database/data-source";
import { logger } from "./shared/utils/logger";

const bootstrap = async (): Promise<void> => {
  await AppDataSource.initialize();

  const app = createApp();
  app.listen(env.PORT, () => {
    logger.info(`life-pilot-api listening on port ${env.PORT}`);
  });
};

bootstrap().catch((error) => {
  logger.error("Failed to start server", error);
  process.exit(1);
});
