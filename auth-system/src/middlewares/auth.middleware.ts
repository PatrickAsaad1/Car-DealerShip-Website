import crypto from "crypto";
import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { prisma } from "../config/prisma";

let ephemeralDevSecret: string | null = null;

// Ensure JWT_SECRET is configured in .env
export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (secret) {
    if (process.env.NODE_ENV === "production" && secret.length < 32) {
      throw new Error("JWT_SECRET must be at least 32 characters in production");
    }
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable is required in production");
  }
  if (!ephemeralDevSecret) {
    ephemeralDevSecret = crypto.randomBytes(48).toString("hex");
    console.warn(
      "[auth] JWT_SECRET not set; using an ephemeral random secret for this dev session.",
    );
  }
  return ephemeralDevSecret;
};

export interface AuthTokenPayload extends JwtPayload {
  userId: string;
  role: string;
  purpose?: string;
}

// Interface to allow req.user to be accessed in controllers
export interface AuthRequest extends Request {
  user?: AuthTokenPayload;
}

async function resolveActiveUser(token: string): Promise<AuthTokenPayload | null> {
  const decoded = jwt.verify(token, getJwtSecret(), {
    algorithms: ["HS256"],
  }) as AuthTokenPayload;

  // Never allow password reset tokens to be used as session tokens
  if (!decoded.userId || decoded.purpose === "password_reset") {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, email: true, role: true },
  });
  if (!user) {
    return null;
  }

  const banned = await prisma.bannedEmail.findUnique({
    where: { email: user.email.toLowerCase() },
  });
  if (banned) {
    return null;
  }

  return {
    ...decoded,
    userId: user.id,
    role: user.role,
  };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided or invalid format.",
    });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided or invalid format.",
    });
  }

  try {
    const activeUser = await resolveActiveUser(token);
    if (!activeUser) {
      return res.status(403).json({
        success: false,
        message: "Invalid, expired, or revoked token.",
      });
    }

    req.user = activeUser;
    next();
  } catch {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

export const optionalAuthMiddleware = async (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next();
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return next();
  }
  try {
    const activeUser = await resolveActiveUser(token);
    if (activeUser) {
      req.user = activeUser;
    }
  } catch {
    // Ignore invalid/expired token for optional auth
  }
  next();
};

export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  if (req.user.role?.toLowerCase() !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }

  next();
};