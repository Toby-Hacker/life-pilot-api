import { AppDataSource } from "../../../shared/database/data-source";
import { CheckIn } from "../../../shared/database/entities";

export class CheckinsRepository {
  private readonly checkinRepo = AppDataSource.getRepository(CheckIn);

  findByDate(userId: string, date: string): Promise<CheckIn | null> {
    return this.checkinRepo.findOne({ where: { userId, date } });
  }

  create(data: Partial<CheckIn>): CheckIn {
    return this.checkinRepo.create(data);
  }

  save(checkin: CheckIn): Promise<CheckIn> {
    return this.checkinRepo.save(checkin);
  }
}

export const checkinsRepository = new CheckinsRepository();
