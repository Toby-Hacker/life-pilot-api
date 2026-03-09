import { authRepository } from "../repository/auth.repository";
import { AppError } from "../../../shared/utils/app-error";
import { signToken } from "../../../shared/utils/jwt";
import { hashPassword, verifyPassword } from "../../../shared/utils/password";

export class AuthService {
  async register(input: {
    email: string;
    password: string;
    name: string;
    timezone?: string;
    planningTime?: string;
    checkinTime?: string;
  }): Promise<{ token: string; user: { id: string; email: string; name: string } }> {
    const existing = await authRepository.findUserByEmail(input.email);
    if (existing) {
      throw new AppError("Email already in use", 409, "EMAIL_TAKEN");
    }

    const passwordHash = await hashPassword(input.password);
    const user = await authRepository.createUser({
      email: input.email,
      passwordHash,
      name: input.name,
      timezone: input.timezone ?? "UTC",
      planningTime: input.planningTime ?? null,
      checkinTime: input.checkinTime ?? null
    });

    const token = signToken({ userId: user.id, email: user.email });
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  async login(input: {
    email: string;
    password: string;
  }): Promise<{ token: string; user: { id: string; email: string; name: string } }> {
    const user = await authRepository.findUserByEmail(input.email);
    if (!user) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    const isValid = await verifyPassword(input.password, user.passwordHash);
    if (!isValid) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    const token = signToken({ userId: user.id, email: user.email });
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  async me(userId: string): Promise<{ id: string; email: string; name: string; timezone: string }> {
    const user = await authRepository.findUserById(userId);
    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      timezone: user.timezone
    };
  }

  logout(): { message: string } {
    return { message: "Logged out" };
  }
}

export const authService = new AuthService();
