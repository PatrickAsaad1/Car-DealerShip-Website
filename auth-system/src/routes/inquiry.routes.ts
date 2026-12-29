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

const router = Router();

// Save inquiry (links to user account if logged in)
router.post("/", optionalAuthMiddleware, createInquiry);

// Logged-in user's inquiries & chat
router.get("/mine", authMiddleware, listMyInquiries);
router.get("/:id/messages", authMiddleware, getInquiryMessages);
router.post("/:id/messages", authMiddleware, sendInquiryMessage);

export default router;
