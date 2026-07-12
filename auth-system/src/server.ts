import dotenv from "dotenv";
import path from "path";
import cors from "cors";

// Force dotenv to look in the parent folder of src
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import express from "express";
// ... rest of your code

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
