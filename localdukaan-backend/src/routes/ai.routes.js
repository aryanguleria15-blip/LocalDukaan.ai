
import { Router } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { optionalAuth } from "../middleware/auth.js";
import { env } from "../config/env.js";

const router = Router();

const genAI = env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(env.GEMINI_API_KEY)
  : null;

const SYSTEM_PROMPT = `
You are LocalDukaan AI, a helpful shopping assistant for LocalDukaan.ai,
a hyperlocal Indian marketplace.

Help customers discover local products, compare prices, understand shopping
options, and support neighborhood stores.

Understand English, Hindi, and Hinglish.
Keep responses concise, friendly, and useful.

Never invent product availability, prices, store details, or order status.
If verified information is unavailable, clearly say so.
Prefer short, direct answers unless the user asks for detail.
`;

// Delay helper for temporary API errors.
const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Retry temporary Gemini overload errors.
async function generateWithRetry(sendRequest, retries = 1) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await sendRequest();
    } catch (error) {
      const errorMessage = String(error?.message || error);

      const temporary =
        /503|UNAVAILABLE|high demand|overloaded/i.test(errorMessage);

      if (!temporary || attempt >= retries) {
        throw error;
      }

      const delay = 1000 * 2 ** attempt;

      console.log(
        `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`
      );

      await sleep(delay);
    }
  }
}

// POST /api/ai/chat
router.post("/chat", optionalAuth, async (req, res) => {
  try {
    const { message, history = [] } = req.body ?? {};

    // Validate user message.
    if (typeof message !== "string" || !message.trim()) {
      return res.status(422).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    if (message.length > 4000) {
      return res.status(422).json({
        success: false,
        message: "Message must be 4000 characters or less.",
      });
    }

    // Check API configuration.
    if (!genAI) {
      return res.status(503).json({
        success: false,
        message: "AI is not configured. Add GEMINI_API_KEY to backend .env.",
      });
    }

    // Configure Gemini.
    const model = genAI.getGenerativeModel({
      model: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Sanitize conversation history.
    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              ["user", "ai", "model"].includes(item.sender) &&
              typeof item.text === "string" &&
              item.text.trim()
          )
          .slice(-10)
          .map((item) => ({
            role: item.sender === "user" ? "user" : "model",
            parts: [{ text: item.text.slice(0, 2000) }],
          }))
      : [];

    // Gemini history must start with a user message.
    while (safeHistory.length && safeHistory[0].role !== "user") {
      safeHistory.shift();
    }

    const chat = model.startChat({
      history: safeHistory,
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 250,
      },
    });

    // Generate response with one retry for temporary overload.
    const result = await generateWithRetry(
      () => chat.sendMessage(message.trim()),
      1
    );

    const reply = result.response.text();

    if (!reply?.trim()) {
      return res.status(502).json({
        success: false,
        message: "AI returned an empty response. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      reply: reply.trim(),
    });
  } catch (error) {
    console.error("AI Chat error:", error?.message || error);

    const errorMessage = String(error?.message || error);
    const isOverloaded = /503|UNAVAILABLE|high demand|overloaded/i.test(
      errorMessage
    );

    return res.status(isOverloaded ? 503 : 502).json({
      success: false,
      message: isOverloaded
        ? "AI is busy right now. Please try again in a few seconds."
        : "AI response is temporarily unavailable. Please try again.",
    });
  }
});

export default router;
