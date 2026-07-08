import dotenv from "dotenv";
import express from "express"; // Make sure to import express
import cors from "cors";

// 1. Initialize environment variables
dotenv.config();

// 2. Initialize the app
const app = express();

// 3. Configure Middleware (This must happen before your routes)
app.use(cors());
app.use(express.json());

// 4. Import your routes (example)
import authRoutes from "./routes/auth.routes";
app.use("/api/auth", authRoutes);

// 5. Start the server
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Server is up and running!");
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`🚀 Server is running on http://0.0.0.0:${PORT}`);
});
