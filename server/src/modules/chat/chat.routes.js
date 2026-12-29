// Route del modulo chat (fase 5)
import express from "express";
import requireAuth from "../../middleware/requireAuth.js";
import {
  askQuestion,
  getConversation,
  getConversations,
} from "./chat.service.js";
import { chatLimiter } from "../../middleware/rateLimit.js";

const maxQuestionLength = 500;
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const routerChat = express.Router();

routerChat.post("/", requireAuth, chatLimiter, async (req, res) => {
  // 1. leggere userId, question e conversationId
  const userId = req.userId;
  const question = req.body.question;
  const conversationId = req.body.conversationId;

  // 2. i controlli sulla domanda
  if (typeof question !== "string") {
    return res.status(400).json({ error: "Domanda mancante" });
  }

  const formattedQuestion = question.trim();
  if (!formattedQuestion) {
    return res.status(400).json({ error: "Domanda mancante" });
  }

  if (formattedQuestion.length > maxQuestionLength) {
    return res.status(400).json({ error: "Domanda troppo lunga" });
  }

  if (conversationId && !uuidPattern.test(conversationId)) {
    return res.status(400).json({ error: "Conversazione non valida" });
  }
  // 3. chiamare il service e rispondere 201

  const result = await askQuestion(userId, formattedQuestion, conversationId);
  return res.status(201).json(result);
});

routerChat.get("/", requireAuth, async (req, res) => {
  const userId = req.userId;
  const conversations = await getConversations(userId);
  return res.status(200).json({ conversations });
});

routerChat.get("/:conversationId", requireAuth, async (req, res) => {
  const userId = req.userId;
  const conversationId = req.params.conversationId;

  if (!uuidPattern.test(conversationId)) {
    return res.status(400).json({ error: "Conversazione non valida" });
  }
  const messages = await getConversation(userId, conversationId);

  return res.status(200).json({ messages });
});

export default routerChat;
