import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getJwtSecret } from "../middlewares/auth.middleware";
import { createUser, findUserByEmail } from "../repositories/user.repository";
import { LoginInput, RegisterInput } from "../validators/auth.validator";

export class AuthError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export const authService = {
  register: async (data: RegisterInput) => {
    const email = data.email.trim().toLowerCase();
    const username = data.username.trim();
    const { password } = data;

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      throw new AuthError("Email is already in use", 409);
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    return createUser({
      username,
      email,
      password: hashedPassword,
      role: "user", // Default role
    });
  },

  login: async (data: LoginInput) => {
    const email = data.email.trim().toLowerCase();
    const { password } = data;

    const user = await findUserByEmail(email);

    if (!user) {
      throw new AuthError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AuthError("Invalid email or password", 401);
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, getJwtSecret(), {
      expiresIn: "1d",
    });

    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  },
};