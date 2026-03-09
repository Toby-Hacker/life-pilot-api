import { AppDataSource } from "../../../shared/database/data-source";
import { User } from "../../../shared/database/entities";

export class UsersRepository {
  private readonly userRepo = AppDataSource.getRepository(User);

  findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { id } });
  }

  save(user: User): Promise<User> {
    return this.userRepo.save(user);
  }
}

export const usersRepository = new UsersRepository();
