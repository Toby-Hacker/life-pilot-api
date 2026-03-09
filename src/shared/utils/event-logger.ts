import { AppDataSource } from "../database/data-source";
import { EventLog } from "../database/entities";
import { EventType } from "../types/enums";
import { logger } from "./logger";

export const logEvent = async (
  userId: string,
  type: EventType,
  payload: Record<string, unknown>
): Promise<void> => {
  try {
    const eventRepository = AppDataSource.getRepository(EventLog);
    await eventRepository.save(
      eventRepository.create({
        userId,
        type,
        payload
      })
    );
  } catch (error) {
    logger.warn("Failed to log event", { type, payload, error });
  }
};
