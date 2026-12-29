import { Response } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

const banEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  reason: z.string().trim().max(300).optional().default(""),
});

export const listUsers = async (_req: AuthRequest, res: Response) => {
  try {
    const [users, bannedList] = await Promise.all([
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
        },
      }),
      prisma.bannedEmail.findMany({
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const bannedMap = new Map(
      bannedList.map((b) => [b.email.toLowerCase(), b.reason || ""]),
    );

    const data = users.map((u) => {
      const lower = u.email.toLowerCase();
      return {
        ...u,
        isBanned: bannedMap.has(lower),
        banReason: bannedMap.get(lower) || "",
      };
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("List users error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load accounts" });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  const id = String(req.params.id || "");
  if (req.user?.userId === id) {
    return res.status(400).json({
      success: false,
      message: "You cannot delete your own admin account.",
    });
  }

  try {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Account not found" });
    }

    await prisma.user.delete({ where: { id } });
    return res.status(200).json({ success: true, message: "Account deleted" });
  } catch (error) {
    console.error("Delete user error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete account" });
  }
};

export const listBannedEmails = async (_req: AuthRequest, res: Response) => {
  try {
    const banned = await prisma.bannedEmail.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.status(200).json({ success: true, data: banned });
  } catch (error) {
    console.error("List banned emails error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load banned emails" });
  }
};

export const banEmail = async (req: AuthRequest, res: Response) => {
  const parsed = banEmailSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid email address",
    });
  }

  const email = parsed.data.email.toLowerCase();
  const reason = parsed.data.reason || "";

  try {
    // Prevent admin from banning their own account
    if (req.user?.userId) {
      const me = await prisma.user.findUnique({
        where: { id: req.user.userId },
        select: { email: true },
      });
      if (me && me.email.toLowerCase() === email) {
        return res.status(400).json({
          success: false,
          message: "You cannot ban your own admin email.",
        });
      }
    }

    const record = await prisma.bannedEmail.upsert({
      where: { email },
      update: { reason },
      create: { email, reason },
    });

    return res.status(200).json({
      success: true,
      message: `${email} has been banned.`,
      data: record,
    });
  } catch (error) {
    console.error("Ban email error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to ban email" });
  }
};

export const unbanEmail = async (req: AuthRequest, res: Response) => {
  const rawEmail = String(req.params.email || "");
  let email: string;
  try {
    email = decodeURIComponent(rawEmail).trim().toLowerCase();
  } catch {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email encoding." });
  }

  const emailCheck = z.string().email().safeParse(email);
  if (!emailCheck.success) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email address." });
  }

  try {
    const existing = await prisma.bannedEmail.findUnique({ where: { email } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Email is not banned" });
    }

    await prisma.bannedEmail.delete({ where: { email } });
    return res.status(200).json({
      success: true,
      message: `${email} has been unbanned.`,
    });
  } catch (error) {
    console.error("Unban email error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to unban email" });
  }
};
