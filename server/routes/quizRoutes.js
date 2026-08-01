import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createQuiz,
  addQuestion,
} from "../controllers/quizController.js";

const router = express.Router();

router.post("/", authMiddleware, createQuiz);

router.post("/:id/questions", authMiddleware, addQuestion);

export default router;