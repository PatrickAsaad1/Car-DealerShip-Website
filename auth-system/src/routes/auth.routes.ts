import { Response, Router } from "express";
import { authController } from "../controllers/auth.controller";
import { AuthRequest, authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Public routes (no token required)
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.post("/send-otp", authController.forgotPassword);
router.post("/verify-otp", authController.verifyOtp);
router.post("/reset-password", authController.resetPassword);

// Protected routes (token required)
// Example: This route requires the user to be logged in
router.get("/me", authMiddleware, (req: AuthRequest, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Authorized access",
    user: req.user, // This data comes from the authMiddleware
  });
});

export default router;
