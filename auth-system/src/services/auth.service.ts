import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt, { JwtPayload } from "jsonwebtoken";
import { prisma } from "../config/prisma";
import { getJwtSecret } from "../middlewares/auth.middleware";
import {
  createUser,
  findUserByEmail,
  findUserByEmailOrUsername,
  updateUserPassword,
} from "../repositories/user.repository";
import {
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  VerifyOtpInput,
} from "../validators/auth.validator";
import { sendOtpEmail } from "./email.service";

const OTP_EXPIRY_MINUTES = 10;
const MAX_OTP_ATTEMPTS = 5;

interface ResetTokenPayload extends JwtPayload {
  email: string;
  purpose: "password_reset";
}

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

    const existingBanned = await prisma.bannedEmail.findUnique({
      where: { email },
    });
    if (existingBanned) {
      throw new AuthError(
        existingBanned.reason
          ? `This email has been banned: ${existingBanned.reason}`
          : "This email has been banned.",
        403,
      );
    }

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
    const identifier = (data.identifier || data.email || "").trim();
    const { password } = data;

    const user = await findUserByEmailOrUsername(identifier);

    if (!user) {
      throw new AuthError("Invalid email/username or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AuthError("Invalid email/username or password", 401);
    }

    const banned = await prisma.bannedEmail.findUnique({
      where: { email: user.email.toLowerCase() },
    });
    if (banned) {
      throw new AuthError(
        banned.reason
          ? `This account has been banned: ${banned.reason}`
          : "This account has been banned.",
        403,
      );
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

  forgotPassword: async (data: ForgotPasswordInput) => {
    const email = data.email.trim().toLowerCase();
    const user = await findUserByEmail(email);

    // Always return a generic message to prevent email enumeration
    const genericResponse = {
      message:
        "If an account with that email exists, a 6-digit OTP code has been sent.",
    };

    if (!user) {
      return genericResponse;
    }

    // If username was provided, verify it matches (case-insensitive)
    if (
      data.username &&
      user.username.trim().toLowerCase() !== data.username.trim().toLowerCase()
    ) {
      return genericResponse;
    }

    // Generate cryptographically random 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    // Invalidate any previous unused OTPs for this email
    await prisma.passwordResetOtp.updateMany({
      where: { email, used: false },
      data: { used: true },
    });

    await prisma.passwordResetOtp.create({
      data: {
        email,
        otpHash,
        expiresAt,
      },
    });

    await sendOtpEmail(email, user.username, otp);

    return genericResponse;
  },

  verifyOtp: async (data: VerifyOtpInput) => {
    const email = data.email.trim().toLowerCase();
    const otp = data.otp.trim();

    const record = await prisma.passwordResetOtp.findFirst({
      where: { email, used: false },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      throw new AuthError("Invalid or expired OTP code.", 400);
    }

    if (record.expiresAt < new Date()) {
      await prisma.passwordResetOtp.update({
        where: { id: record.id },
        data: { used: true },
      });
      throw new AuthError("OTP code has expired. Please request a new one.", 400);
    }

    if (record.attempts >= MAX_OTP_ATTEMPTS) {
      await prisma.passwordResetOtp.update({
        where: { id: record.id },
        data: { used: true },
      });
      throw new AuthError(
        "Too many failed attempts. Please request a new OTP code.",
        429,
      );
    }

    const isMatch = await bcrypt.compare(otp, record.otpHash);
    if (!isMatch) {
      await prisma.passwordResetOtp.update({
        where: { id: record.id },
        data: { attempts: record.attempts + 1 },
      });
      throw new AuthError("Invalid OTP code.", 400);
    }

    await prisma.passwordResetOtp.update({
      where: { id: record.id },
      data: { used: true },
    });

    const resetToken = jwt.sign(
      { email, purpose: "password_reset" },
      getJwtSecret(),
      { expiresIn: "15m" },
    );

    return {
      message: "OTP code verified successfully.",
      resetToken,
    };
  },

  resetPassword: async (data: ResetPasswordInput) => {
    let payload: ResetTokenPayload;
    try {
      payload = jwt.verify(
        data.resetToken,
        getJwtSecret(),
      ) as ResetTokenPayload;
    } catch {
      throw new AuthError(
        "Reset session expired or invalid. Please request a new OTP.",
        401,
      );
    }

    if (payload.purpose !== "password_reset" || !payload.email) {
      throw new AuthError("Invalid reset token.", 401);
    }

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);
    await updateUserPassword(payload.email, hashedPassword);

    return {
      message: "Password changed successfully. You can now log in.",
    };
  },
};