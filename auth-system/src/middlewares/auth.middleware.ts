import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

// Ensure you have your JWT_SECRET in your .env file
export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable is required in production");
  }
  return "dev_fallback_secret_key";
};

export interface AuthTokenPayload extends JwtPayload {
  userId: string;
  role: string;
}

// Interface to allow req.user to be accessed in your controllers
export interface AuthRequest extends Request {
  user?: AuthTokenPayload;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Retrieve the Authorization header
  const authHeader = req.headers.authorization;

  // 2. Validate header existence and "Bearer " prefix
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided or invalid format.",
    });
  }

  // 3. Extract the actual token from "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided or invalid format.",
    });
  }

  try {
    // 4. Verify the token using the secret key
    const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;

    // 5. Attach decoded user information to the request object
    req.user = decoded;

    // 6. Proceed to the next step (controller)
    next();
  } catch (error) {
    // Token is either invalid or expired
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

export const optionalAuthMiddleware = (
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
    req.user = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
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