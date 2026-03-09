import { AppDataSource } from "../../../shared/database/data-source";
import { Goal } from "../../../shared/database/entities";

export class GoalsRepository {
  private readonly goalRepo = AppDataSource.getRepository(Goal);

  listByUser(userId: string): Promise<Goal[]> {
    return this.goalRepo.find({
      where: { userId },
      order: { createdAt: "DESC" }
    });
  }

  findByIdForUser(goalId: string, userId: string): Promise<Goal | null> {
    return this.goalRepo.findOne({
      where: { id: goalId, userId },
      relations: { milestones: true, projects: true }
    });
  }

  create(data: Partial<Goal>): Promise<Goal> {
    const goal = this.goalRepo.create(data);
    return this.goalRepo.save(goal);
  }

  async update(goal: Goal, input: Partial<Goal>): Promise<Goal> {
    Object.assign(goal, input);
    return this.goalRepo.save(goal);
  }

  delete(goal: Goal): Promise<Goal> {
    return this.goalRepo.remove(goal);
  }
}

export const goalsRepository = new GoalsRepository();
