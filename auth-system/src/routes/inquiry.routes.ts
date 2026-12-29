import { Router } from "express";
import {
  createInquiry,
  getInquiryMessages,
  listMyInquiries,
  sendInquiryMessage,
} from "../controllers/inquiry.controller";
import {
  authMiddleware,
  optionalAuthMiddleware,
} from "../middlewares/auth.middleware";
import {
  inquiryLimiter,
  messageLimiter,
  validateUuidParam,
} from "../middlewares/security.middleware";

const router = Router();

// Save inquiry (links to user account if logged in)
router.post("/", inquiryLimiter, optionalAuthMiddleware, createInquiry);

// Logged-in user's inquiries & chat
router.get("/mine", authMiddleware, listMyInquiries);
router.get(
  "/:id/messages",
  authMiddleware,
  validateUuidParam("id"),
  getInquiryMessages,
);
router.post(
  "/:id/messages",
  messageLimiter,
  authMiddleware,
  validateUuidParam("id"),
  sendInquiryMessage,
);

export default router;
