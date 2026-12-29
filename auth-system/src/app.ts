import express from "express";
import path from "path";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import adminRoutes from "./routes/admin.routes";
import authRoutes from "./routes/auth.routes";
import carRoutes from "./routes/car.routes";
import inquiryRoutes from "./routes/inquiry.routes";

const app = express();
const projectRoot = path.resolve(__dirname, "../..");
const templatesDir = path.join(projectRoot, "Templates");

// Middleware
app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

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

// Static site folders
app.use("/Assets", express.static(path.join(projectRoot, "Assets")));
app.use("/Style", express.static(path.join(projectRoot, "Style")));
app.use("/Script", express.static(path.join(projectRoot, "Script")));
app.use("/Templates", express.static(templatesDir));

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

export default app;