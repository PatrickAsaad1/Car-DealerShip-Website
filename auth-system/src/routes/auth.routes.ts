import { Response, Router } from "express";
import { authController } from "../controllers/auth.controller";
import { AuthRequest, authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Public routes (no token required)
router.post("/register", authController.register);
router.post("/login", authController.login);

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
