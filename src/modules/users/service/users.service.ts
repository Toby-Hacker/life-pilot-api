import { AppError } from "../../../shared/utils/app-error";
import { User } from "../../../shared/database/entities";
import { usersRepository } from "../repository/users.repository";

export class UsersService {
  async getProfile(userId: string): Promise<User> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    return user;
  }

  async updatePreferences(
    userId: string,
    input: { timezone?: string; planningTime?: string | null; checkinTime?: string | null }
  ): Promise<User> {
    const user = await this.getProfile(userId);
    if (input.timezone !== undefined) user.timezone = input.timezone;
    if (input.planningTime !== undefined) user.planningTime = input.planningTime;
    if (input.checkinTime !== undefined) user.checkinTime = input.checkinTime;
    return usersRepository.save(user);
  }
}

export const usersService = new UsersService();
