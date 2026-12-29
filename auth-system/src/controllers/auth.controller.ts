import { Request, Response } from "express";
import { AuthError, authService } from "../services/auth.service";
import { loginSchema, registerSchema } from "../validators/auth.validator";

export const registerController = async (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid registration data",
    });
  }

  try {
    const user = await authService.register(parsed.data);
    return res.status(201).json({ success: true, data: user });
  } catch (error: unknown) {
    if (error instanceof AuthError) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    console.error("Register error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const loginController = async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid login data",
    });
  }

  try {
    const result = await authService.login(parsed.data);
    return res.status(200).json({ success: true, data: result });
  } catch (error: unknown) {
    if (error instanceof AuthError) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const authController = {
  register: registerController,
  login: loginController,
};
