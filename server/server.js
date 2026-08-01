
import userRoutes from "./routes/userRoutes.js";

import quizRoutes from "./routes/quizRoutes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 QuizMaster API is running...",
  });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});