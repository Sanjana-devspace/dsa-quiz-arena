const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

// 1. MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch((err) => console.error("MongoDB Error:", err.message));

// 2. Database Schema
const scoreSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  topic: String,
  difficulty: String,
  score: Number,
  createdAt: { type: Date, default: Date.now },
});
const Score = mongoose.model("Score", scoreSchema);

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get("/", (req, res) => {
  res.send("DSA Quiz Arena MERN Backend is running!");
});

// Route 1: Generate Quiz
app.get("/api/quiz", async (req, res) => {
  try {
    const topic = req.query.topic || "Recursion";
    const difficulty = req.query.difficulty || "Easy";

    const prompt = `Generate 3 multiple-choice questions on C++17 Data Structures and Algorithms.
Topic: ${topic}
Difficulty: ${difficulty}
Return ONLY a valid JSON array (no markdown) where each object has:
- "question": string
- "codeSnippet": string (short C++ code if needed, otherwise "")
- "options": array of 4 strings
- "correctIndex": number (0 to 3)
- "explanation": short 1-sentence reason`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const questions = JSON.parse(response.text);
    res.json({ topic, difficulty, questions });
  } catch (error) {
    res.status(500).json({ error: "AI se questions nahi aa paye." });
  }
});

// Route 2: Adaptive Follow-up Question
app.post("/api/remedial", async (req, res) => {
  try {
    const { topic, failedQuestion, wrongAnswer } = req.body;

    const prompt = `A student practicing C++17 DSA (${topic}) got this question wrong:
Question: "${failedQuestion}"
Student's wrong answer: "${wrongAnswer}"
Generate 1 new follow-up multiple-choice question testing the exact same C++ concept.
Return ONLY a valid JSON object (no markdown) with:
- "question": string
- "codeSnippet": string (short C++ code if needed, otherwise "")
- "options": array of 4 strings
- "correctIndex": number (0 to 3)
- "explanation": short 1-sentence reason`;


    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const remedialQuestion = JSON.parse(response.text);
    res.json({ remedialQuestion });
  } catch (error) {
    res.status(500).json({ error: "Follow-up question nahi ban paya." });
  }
});
// Route 2.5: Live AI Hint while solving a question
app.post("/api/hint", async (req, res) => {
  try {
    const { topic, question, codeSnippet } = req.body;

    const prompt = `A student solving a C++17 DSA (${topic}) quiz question asked for a hint.
Question: "${question}"
Code: "${codeSnippet || "None"}"
Give a helpful 1-sentence conceptual nudge or clue without directly naming the correct option.
Return ONLY a valid JSON object (no markdown) with:
- "hint": string`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const data = JSON.parse(response.text);
    res.json({ hint: data.hint });
  } catch (error) {
    res.status(500).json({ error: "Hint generate nahi ho paya." });
  }
});


// Route 3: Score ko MongoDB me save karna
app.post("/api/scores", async (req, res) => {
  try {
    const { playerName, topic, difficulty, score } = req.body;
    const newEntry = await Score.create({ playerName, topic, difficulty, score });
    res.json({ success: true, entry: newEntry });
  } catch (error) {
    res.status(500).json({ error: "Score save nahi ho paya." });
  }
});

// Route 4: Top 5 Leaderboard fetch karna
app.get("/api/leaderboard", async (req, res) => {
  try {
    const topScores = await Score.find().sort({ score: -1 }).limit(5);
    res.json(topScores);
  } catch (error) {
    res.status(500).json({ error: "Leaderboard load nahi nahi paya." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});