import dotenv from "dotenv";
import path from "path";

// Force dotenv to look in the parent folder of src before importing app
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import app from "./app";
import { prisma } from "./config/prisma";

// Start the server
const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

const shutdown = async () => {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
