import { CheckIn } from "../../../shared/database/entities";
import { EventType } from "../../../shared/types/enums";
import { logEvent } from "../../../shared/utils/event-logger";
import { checkinsRepository } from "../repository/checkins.repository";

export class CheckinsService {
  async upsertCheckin(input: {
    userId: string;
    date: string;
    wins?: string | null;
    blockers?: string | null;
    mood?: number | null;
    energy?: number | null;
    notes?: string | null;
  }): Promise<CheckIn> {
    const existing = await checkinsRepository.findByDate(input.userId, input.date);

    const checkin = existing ??
      checkinsRepository.create({
        userId: input.userId,
        date: input.date
      });

    checkin.wins = input.wins ?? null;
    checkin.blockers = input.blockers ?? null;
    checkin.mood = input.mood ?? null;
    checkin.energy = input.energy ?? null;
    checkin.notes = input.notes ?? null;

    const saved = await checkinsRepository.save(checkin);

    await logEvent(input.userId, EventType.CHECKIN_SUBMITTED, {
      checkinId: saved.id,
      date: saved.date
    });

    return saved;
  }

  getByDate(userId: string, date: string): Promise<CheckIn | null> {
    return checkinsRepository.findByDate(userId, date);
  }
}

export const checkinsService = new CheckinsService();
