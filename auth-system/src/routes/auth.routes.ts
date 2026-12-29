import { Response, Router } from "express";
import { authController } from "../controllers/auth.controller";
import { AuthRequest, authMiddleware } from "../middlewares/auth.middleware";
import { authLimiter, otpLimiter } from "../middlewares/security.middleware";

const router = Router();

// Public routes (no token required, strictly rate-limited)
router.post("/register", authLimiter, authController.register);
router.post("/login", authLimiter, authController.login);
router.post("/forgot-password", otpLimiter, authController.forgotPassword);
router.post("/send-otp", otpLimiter, authController.forgotPassword);
router.post("/verify-otp", otpLimiter, authController.verifyOtp);
router.post("/reset-password", otpLimiter, authController.resetPassword);

// Protected routes (token required)
router.get("/me", authMiddleware, (req: AuthRequest, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Authorized access",
    user: {
      userId: req.user?.userId,
      role: req.user?.role,
    },
  });
});

export default router;
