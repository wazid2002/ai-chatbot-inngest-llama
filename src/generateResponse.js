import axios from "axios";
import { inngest } from "./inngestClient.js";

// The actual function that calls OpenRouter
export async function runPrompt(prompt) {
  const systemPrompt = `
You are an expert web developer. Generate clean, working code in response to prompts.
Return only code, no explanations or markdown formatting.
`;

  const response = await axios.post(
    "https://api.openrouter.ai/v1/chat/completions",
    {
      model: "meta-llama/llama-4-maverick:latest", // use your model ID
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const message = response.data.choices?.[0]?.message?.content || "No response";
  console.log("\n🧠 AI Response:\n", message);

  return message;
}

// Create Inngest function (for cloud/local dev if needed)
export const generateResponse = inngest.createFunction(
  { id: "generate-response" },
  { event: "chat/prompt.received" },
  async ({ event }) => {
    return runPrompt(event.data.prompt);
  }
);