import Quiz from "../models/Quiz.js";

// ================= CREATE QUIZ =================
export const createQuiz = async (req, res) => {
  try {
    const { title, description, category, difficulty, timeLimit } = req.body;

    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "Title and category are required",
      });
    }

    const quiz = await Quiz.create({
      title,
      description,
      category,
      difficulty,
      timeLimit,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Quiz created successfully",
      quiz,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= ADD QUESTION =================
export const addQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      question,
      options,
      correctAnswer,
      marks,
    } = req.body;

    const quiz = await Quiz.findById(id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    quiz.questions.push({
      question,
      options,
      correctAnswer,
      marks,
    });

    await quiz.save();

    res.status(201).json({
      success: true,
      message: "Question added successfully",
      quiz,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};