import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

import statusRoutes from "./routes/status.routes";

app.use("/api", statusRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "VaultX API Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});