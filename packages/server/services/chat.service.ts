import { conversationRepository } from "../repositories/conversation.repository";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type ChatResponse = {
  id: string;
  message: string;
};
export const chatService = {
  async sendMessageStream(
    prompt: string,
    conversationId: string,
    onToken: (token: string) => void,
  ): Promise<string> {
    const responseStream = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      stream: true,
    });
    let fullMessage = "";
    for await (const chunk of responseStream) {
      const token = chunk.choices?.[0]?.delta?.content || "";
      if (token) {
        fullMessage += token;
        onToken(token);
      }
    }
    return fullMessage;
  },
};
