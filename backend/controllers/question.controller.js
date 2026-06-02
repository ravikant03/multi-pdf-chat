import { askQuestion } from "../services/ragService.js";

export const chat = async (req, res) => {
  try {
    const { question } = req.body;

    const result = await askQuestion(question.trim());

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
