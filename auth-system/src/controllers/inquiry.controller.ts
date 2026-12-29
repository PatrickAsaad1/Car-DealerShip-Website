import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import {
  inquiryMessageSchema,
  inquirySchema,
  inquiryStatusSchema,
} from "../validators/admin.validator";

export const createInquiry = async (req: AuthRequest, res: Response) => {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid inquiry data",
    });
  }

  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        ...parsed.data,
        userId: req.user?.userId || null,
      },
    });

    return res.status(201).json({
      success: true,
      data: inquiry,
    });
  } catch (error) {
    console.error("Create inquiry error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to submit inquiry" });
  }
};

export const listInquiries = async (_req: AuthRequest, res: Response) => {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, username: true, email: true },
        },
        _count: {
          select: { messages: true },
        },
      },
    });
    return res.status(200).json({ success: true, data: inquiries });
  } catch (error) {
    console.error("List inquiries error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load inquiries" });
  }
};

export const listMyInquiries = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res
      .status(401)
      .json({ success: false, message: "Authentication required" });
  }

  try {
    const inquiries = await prisma.inquiry.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { messages: true },
        },
      },
    });
    return res.status(200).json({ success: true, data: inquiries });
  } catch (error) {
    console.error("List my inquiries error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load your inquiries" });
  }
};

export const getInquiryMessages = async (req: AuthRequest, res: Response) => {
  const id = String(req.params.id || "");
  const userId = req.user?.userId;
  const isAdmin = req.user?.role?.toLowerCase() === "admin";

  if (!userId) {
    return res
      .status(401)
      .json({ success: false, message: "Authentication required" });
  }

  try {
    const inquiry = await prisma.inquiry.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, username: true, email: true } },
      },
    });

    if (!inquiry) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    }

    if (!isAdmin && inquiry.userId !== userId) {
      return res
        .status(403)
        .json({ success: false, message: "Access denied" });
    }

    const messages = await prisma.inquiryMessage.findMany({
      where: { inquiryId: id },
      orderBy: { createdAt: "asc" },
    });

    return res.status(200).json({
      success: true,
      data: {
        inquiry,
        messages,
      },
    });
  } catch (error) {
    console.error("Get inquiry messages error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load messages" });
  }
};

export const sendInquiryMessage = async (req: AuthRequest, res: Response) => {
  const id = String(req.params.id || "");
  const userId = req.user?.userId;
  const isAdmin = req.user?.role?.toLowerCase() === "admin";

  if (!userId) {
    return res
      .status(401)
      .json({ success: false, message: "Authentication required" });
  }

  const parsed = inquiryMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid message",
    });
  }

  try {
    const [inquiry, sender] = await Promise.all([
      prisma.inquiry.findUnique({ where: { id } }),
      prisma.user.findUnique({
        where: { id: userId },
        select: { username: true, role: true },
      }),
    ]);

    if (!inquiry) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    }

    if (!isAdmin && inquiry.userId !== userId) {
      return res
        .status(403)
        .json({ success: false, message: "Access denied" });
    }

    const msg = await prisma.inquiryMessage.create({
      data: {
        inquiryId: id,
        senderId: userId,
        senderRole: isAdmin ? "admin" : "user",
        senderName: sender?.username || (isAdmin ? "Admin" : "Customer"),
        text: parsed.data.text,
      },
    });

    // When admin replies to a new inquiry, mark it as contacted
    if (isAdmin && inquiry.status === "new") {
      await prisma.inquiry.update({
        where: { id },
        data: { status: "contacted" },
      });
    }

    return res.status(201).json({ success: true, data: msg });
  } catch (error) {
    console.error("Send inquiry message error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to send message" });
  }
};

export const updateInquiryStatus = async (req: AuthRequest, res: Response) => {
  const id = String(req.params.id || "");
  const parsed = inquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Status must be new, contacted, or closed",
    });
  }

  try {
    const existing = await prisma.inquiry.findUnique({ where: { id } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    }

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status: parsed.data.status },
    });
    return res.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    console.error("Update inquiry error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update inquiry" });
  }
};

export const deleteInquiry = async (req: AuthRequest, res: Response) => {
  const id = String(req.params.id || "");
  try {
    const existing = await prisma.inquiry.findUnique({ where: { id } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    }

    await prisma.inquiry.delete({ where: { id } });
    return res.status(200).json({ success: true, message: "Inquiry deleted" });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete inquiry" });
  }
};
