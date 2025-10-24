import express from "express";
import dotenv from "dotenv";
import { runPrompt } from "./generateResponse.js"; // <-- import the normal function

dotenv.config();
const app = express();
app.use(express.json());

app.post("/prompt", async (req, res) => {
  const { prompt } = req.body;

  try {
    const output = await runPrompt(prompt); // <-- call the function
    res.json({ status: "executed locally", output });
  } catch (err) {
    console.error("OpenRouter Error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to generate AI response" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));