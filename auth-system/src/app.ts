import express, { NextFunction, Request, Response } from "express";
import path from "path";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { apiLimiter } from "./middlewares/security.middleware";
import adminRoutes from "./routes/admin.routes";
import authRoutes from "./routes/auth.routes";
import carRoutes from "./routes/car.routes";
import inquiryRoutes from "./routes/inquiry.routes";

const app = express();
const projectRoot = path.resolve(__dirname, "../..");
const templatesDir = path.join(projectRoot, "Templates");
const isProduction = process.env.NODE_ENV === "production";

app.disable("x-powered-by");

// CORS allowlist
const defaultDevOrigins = [
  "http://localhost:5000",
  "http://127.0.0.1:5000",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];
const envOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
const allowedOrigins = new Set(
  isProduction ? envOrigins : [...defaultDevOrigins, ...envOrigins],
);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / non-browser requests (no Origin header)
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin)) return callback(null, true);
      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 600,
  }),
);

// Security headers (Helmet)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdnjs.cloudflare.com",
          "https://fonts.googleapis.com",
        ],
        fontSrc: [
          "'self'",
          "https://cdnjs.cloudflare.com",
          "https://fonts.gstatic.com",
          "data:",
        ],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: isProduction
          ? ["'self'", ...envOrigins]
          : ["'self'", ...defaultDevOrigins, ...envOrigins],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: isProduction ? [] : null,
      },
    },
    crossOriginResourcePolicy: { policy: "same-site" },
    frameguard: { action: "deny" },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts: isProduction
      ? { maxAge: 31536000, includeSubDomains: true, preload: true }
      : false,
  }),
);

// Body parsing with strict size limits
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
app.use(cookieParser());
app.use(morgan(isProduction ? "combined" : "dev"));

// Rate limiting on API routes
app.use("/api", apiLimiter);
app.use("/auth", apiLimiter);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/admin", adminRoutes);

// Health / root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication API is running 🚀",
  });
});

// Static site folders (deny dotfiles)
const staticOpts = { dotfiles: "deny" as const, index: false };
app.use("/Assets", express.static(path.join(projectRoot, "Assets"), staticOpts));
app.use("/Style", express.static(path.join(projectRoot, "Style"), staticOpts));
app.use("/Script", express.static(path.join(projectRoot, "Script"), staticOpts));
app.use("/Templates", express.static(templatesDir, staticOpts));

// Catch-all for unknown routes
app.use((req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/auth/")) {
    return res.status(404).json({
      success: false,
      message: "API route not found",
    });
  }
  return res.redirect("/Templates/404.html");
});

// Global error handler (never leak stack traces or internals)
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  if (
    err instanceof SyntaxError &&
    "status" in err &&
    (err as { status?: number }).status === 400
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload.",
    });
  }

  console.error("Unhandled server error:", err);
  if (res.headersSent) {
    return;
  }
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

export default app;