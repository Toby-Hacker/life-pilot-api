import { AppDataSource } from "../../../shared/database/data-source";
import { WeeklyReview } from "../../../shared/database/entities";

export class ReviewsRepository {
  private readonly reviewRepo = AppDataSource.getRepository(WeeklyReview);

  findByWeek(userId: string, weekStart: string): Promise<WeeklyReview | null> {
    return this.reviewRepo.findOne({ where: { userId, weekStart } });
  }

  create(data: Partial<WeeklyReview>): WeeklyReview {
    return this.reviewRepo.create(data);
  }

  save(review: WeeklyReview): Promise<WeeklyReview> {
    return this.reviewRepo.save(review);
  }
}

export const reviewsRepository = new ReviewsRepository();
