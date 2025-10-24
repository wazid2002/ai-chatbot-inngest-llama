
import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "ai-chatbot-inngest",
  name: "AI Chat Bot",
  apiKey: process.env.INNGEST_API_KEY || "", // optional, empty for local
  dev: true, // important for local testing
});