import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

const getJwtConfig = (): { secret: string; expiresIn: SignOptions["expiresIn"] } => ({
  secret: env.JWT_SECRET,
  expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
});

export const signToken = (payload: { userId: string; email: string }): string => {
  const { secret, expiresIn } = getJwtConfig();
  return jwt.sign(payload, secret, { expiresIn });
};

export const verifyToken = (token: string): JwtPayload & { userId: string; email: string } => {
  const { secret } = getJwtConfig();
  return jwt.verify(token, secret) as JwtPayload & { userId: string; email: string };
};
