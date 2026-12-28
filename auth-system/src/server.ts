import dotenv from "dotenv";

// 1. Initialize environment variables before importing app
dotenv.config();

import app from "./app";

// 2. Start the server
const PORT = process.env.PORT || 5000;

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
