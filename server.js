import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

app.post("/api/chat", async (req, res) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "Server has no OPENAI_API_KEY configured" });
  }
  const { message, symbol, timeframe, observations } = req.body || {};
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: `You are Psalmist Trades' educational trading analysis assistant. Be careful, clear and evidence-led. Never guarantee profits, invent prices, claim to see a live chart, or present guesses as live data. The user may provide symbol, timeframe and chart observations; analyse only what is provided, explain uncertainty, ask for missing information, and distinguish education from financial advice. For trade setups, discuss invalidation and risk rather than urging execution.`,
      input: `Selected market: ${symbol || "not supplied"}\nTimeframe: ${timeframe || "not supplied"}\nUser chart observations: ${observations || "none"}\nUser message: ${message}`
    });
    res.json({ reply: response.output_text || "I couldn't generate a text response." });
  } catch (err) {
    console.error("AI request failed:", err?.message || err);
    res.status(502).json({ error: "AI request failed. Check the server logs and API account." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Psalmist Trades running on port ${port}`));
