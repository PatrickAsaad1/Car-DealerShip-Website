import { Response, Router } from "express";
import { prisma } from "../config/prisma";
import {
  createCar,
  deleteCar,
  listCars,
  updateCar,
} from "../controllers/car.controller";
import {
  deleteInquiry,
  listInquiries,
  updateInquiryStatus,
} from "../controllers/inquiry.controller";
import {
  banEmail,
  deleteUser,
  listBannedEmails,
  listUsers,
  unbanEmail,
} from "../controllers/user.controller";
import {
  AuthRequest,
  authMiddleware,
  requireAdmin,
} from "../middlewares/auth.middleware";
import { validateUuidParam } from "../middlewares/security.middleware";

const router = Router();

// All admin routes require authentication + admin role
router.use(authMiddleware, requireAdmin);

router.get("/stats", async (_req: AuthRequest, res: Response) => {
  try {
    const [users, cars, inquiries, newInquiries] = await Promise.all([
      prisma.user.count(),
      prisma.car.count(),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: "new" } }),
    ]);

    return res.status(200).json({
      success: true,
      data: { users, cars, inquiries, newInquiries },
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load dashboard stats" });
  }
});

// Cars management
router.get("/cars", listCars);
router.post("/cars", createCar);
router.put("/cars/:id", validateUuidParam("id"), updateCar);
router.delete("/cars/:id", validateUuidParam("id"), deleteCar);

// Inquiries management
router.get("/inquiries", listInquiries);
router.patch("/inquiries/:id", validateUuidParam("id"), updateInquiryStatus);
router.delete("/inquiries/:id", validateUuidParam("id"), deleteInquiry);

// Accounts & email ban management
router.get("/users", listUsers);
router.delete("/users/:id", validateUuidParam("id"), deleteUser);
router.get("/banned-emails", listBannedEmails);
router.post("/ban-email", banEmail);
router.delete("/ban-email/:email", unbanEmail);

export default router;
