import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import scoreRoutes from "./routes/score.js";
import drawRoutes from "./routes/draw.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/score", scoreRoutes);
app.use("/api/draw", drawRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("DB Connected");
  app.listen(5402, () => console.log("Server running"));
});