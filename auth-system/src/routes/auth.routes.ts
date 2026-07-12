import { Router } from "express";
import { authController, loginController } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Public routes (no token required)
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/login", loginController);

// Protected routes (token required)
// Example: This route requires the user to be logged in
router.get("/me", authMiddleware, (req: any, res: any) => {
  res.status(200).json({
    success: true,
    message: "Authorized access",
    user: req.user // This data comes from the authMiddleware
  });
});

export default router;
