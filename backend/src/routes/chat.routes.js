import express from "express";
import { searchArticles } from "../services/search.service.js";
import { askAI } from "../services/openai.service.js";
import Conversation from "../models/Conversation.js";
import QueryLog from "../models/QueryLog.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { sessionId, message } = req.body;

  await QueryLog.create({ query: message });

  const articles = await searchArticles(message);
  const context = articles.map(a => a.content).join("\n");

  let reply;

  try {
    reply = await askAI(context, message);
  } catch (err) {
    // Fallback if OpenAI quota / network fails
    reply =
      context ||
      "Sorry, I’m temporarily unable to generate an AI response.";
  }

  const conversation =
    (await Conversation.findOne({ sessionId })) ||
    new Conversation({ sessionId, messages: [] });

  conversation.messages.push(
    { role: "user", content: message },
    { role: "assistant", content: reply }
  );

  await conversation.save();

  res.json({ reply });
});

export default router;
