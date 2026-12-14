const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const OpenAI = require("openai");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/", rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: "draft-7", legacyHeaders: false }));
app.use(express.static("."));
app.get("/health", (_req, res) => res.json({ ok: true }));
app.post("/api/reading", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "The reading service is not configured yet. The site owner must add the OpenAI API key to hosting secrets." });
    const { name = "", category, question, spread, cards } = req.body || {};
    if (typeof question !== "string" || !question.trim() || question.length > 1200) return res.status(400).json({ error: "Please enter a question of up to 1,200 characters." });
    if (!Array.isArray(cards) || ![1,3,5].includes(Number(spread)) || cards.length !== Number(spread) || cards.some(c => typeof c.name !== "string" || typeof c.position !== "string")) return res.status(400).json({ error: "The selected card spread is invalid. Please try again." });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = [
      "You are the reflective tarot and angel-guidance voice of 222 Angel Divine Blessings. Tagline: Ask • Receive • Believe.",
      "Write a thoughtful, emotionally intelligent interpretation in a warm, grounded, gentle voice. Avoid generic or robotic wording.",
      "This is spiritual reflection and entertainment, not certain prediction. Never guarantee outcomes, claim supernatural certainty, diagnose, or give professional medical, legal, financial or mental-health advice. Do not claim to know another person's private thoughts or future actions.",
      "Use only the cards supplied. Interpret each card in its position, connect the spread to the question, offer agency-preserving possibilities and one or two practical reflection prompts. Avoid fear-based language.",
      "Use headings: Opening message; Card-by-card reflection; The bigger picture; A gentle next step; Closing affirmation. Do not overuse bullet points.",
      "Name: " + String(name).slice(0,50), "Category: " + String(category || "General Guidance").slice(0,80),
      "Question: " + question.trim(), "Cards: " + JSON.stringify(cards)
    ].join("\n\n");
    const response = await client.responses.create({ model: process.env.OPENAI_MODEL || "gpt-5-mini", input: prompt, store: false });
    if (!response.output_text) return res.status(502).json({ error: "The AI service returned an empty response. Please try again." });
    res.json({ reading: response.output_text });
  } catch (error) {
    console.error("Reading generation failed:", error.message);
    res.status(502).json({ error: "We couldn't generate your reading right now. Please try again." });
  }
});
app.listen(PORT, () => console.log("222 Angel Divine Blessings running on port " + PORT));