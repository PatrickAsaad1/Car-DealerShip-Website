import { z } from "zod";

// Defines the validation rules for a new user registration
export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(31, "Username must be less than 32 characters")
    .regex(
      /^[a-zA-Z0-9_.\- ]+$/,
      "Username can only contain letters, numbers, spaces, and _ . -",
    ),
  email: z.string().trim().toLowerCase().email("Invalid email address").max(254),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(63, "Password must be less than 64 characters"),
});

// Defines the validation rules for a user login (accepts email or username)
export const loginSchema = z
  .object({
    identifier: z.string().trim().min(1, "Email or username is required").optional(),
    email: z.string().trim().min(1, "Email or username is required").optional(),
    password: z.string().min(1, "Password is required"),
  })
  .refine((data) => Boolean(data.identifier || data.email), {
    message: "Email or username is required",
    path: ["identifier"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  username: z.string().trim().min(3, "Username must be at least 3 characters").optional(),
});

export const verifyOtpSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "OTP code must be 6 digits"),
});

export const resetPasswordSchema = z
  .object({
    resetToken: z.string().min(1, "Reset token is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(63, "Password must be less than 64 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;