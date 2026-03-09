import { AppDataSource } from "../../../shared/database/data-source";
import { User } from "../../../shared/database/entities";

export class AuthRepository {
  private readonly userRepo = AppDataSource.getRepository(User);

  findUserByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }

  findUserById(id: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { id } });
  }

  createUser(data: Partial<User>): Promise<User> {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }
}

export const authRepository = new AuthRepository();
