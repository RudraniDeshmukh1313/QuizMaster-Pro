import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createQuiz } from "../controllers/quizController.js";

const router = express.Router();

router.post("/", authMiddleware, createQuiz);

export default router;