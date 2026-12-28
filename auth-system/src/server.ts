import dotenv from "dotenv";
import path from "path";

// Force dotenv to look in the parent folder of src before importing app
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import app from "./app";

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
