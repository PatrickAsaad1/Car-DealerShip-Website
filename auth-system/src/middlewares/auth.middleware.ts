import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Ensure you have your JWT_SECRET in your .env file
export const getJwtSecret = (): string =>
  process.env.JWT_SECRET || "dev_fallback_secret_key";

// Interface to allow req.user to be accessed in your controllers
interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Retrieve the Authorization header
  const authHeader = req.headers.authorization;

  // 2. Validate header existence and "Bearer " prefix
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ 
      success: false, 
      message: "Access denied. No token provided or invalid format." 
    });
  }

  // 3. Extract the actual token from "Bearer <token>"
  const token = authHeader.split(" ")[1];

  try {
    // 4. Verify the token using the secret key
    const decoded = jwt.verify(token, getJwtSecret());
    
    // 5. Attach decoded user information to the request object
    req.user = decoded;
    
    // 6. Proceed to the next step (controller)
    next();
  } catch (error) {
    // Token is either invalid or expired
    return res.status(403).json({ 
      success: false, 
      message: "Invalid or expired token." 
    });
  }
};