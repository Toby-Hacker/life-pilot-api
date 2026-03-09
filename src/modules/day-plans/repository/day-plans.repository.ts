import { AppDataSource } from "../../../shared/database/data-source";
import { DayPlan, DayPlanItem } from "../../../shared/database/entities";

export class DayPlansRepository {
  private readonly dayPlanRepo = AppDataSource.getRepository(DayPlan);
  private readonly itemRepo = AppDataSource.getRepository(DayPlanItem);

  findByDate(userId: string, date: string): Promise<DayPlan | null> {
    return this.dayPlanRepo.findOne({
      where: { userId, date },
      relations: { items: { task: true } }
    });
  }

  save(plan: DayPlan): Promise<DayPlan> {
    return this.dayPlanRepo.save(plan);
  }

  create(data: Partial<DayPlan>): DayPlan {
    return this.dayPlanRepo.create(data);
  }

  async replaceItems(dayPlanId: string, items: DayPlanItem[]): Promise<void> {
    await this.itemRepo.delete({ dayPlanId });
    if (items.length > 0) {
      await this.itemRepo.save(items);
    }
  }

  createItem(data: Partial<DayPlanItem>): DayPlanItem {
    return this.itemRepo.create(data);
  }
}

export const dayPlansRepository = new DayPlansRepository();
