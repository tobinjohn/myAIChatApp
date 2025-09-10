import express from "express";
import type { Request, Response } from "express";
import OpenAI from "openai";
import z from "zod";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;
const conversations = new Map<string, string>();
const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt is required")
    .max(500, "Prompt is too long"),
  conversationId: z.string().uuid(),
});

app.get("/", (req: Request, res: Response) => {
  res.send(process.env.OPENAI_API_KEY);
});

app.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the server!" });
});

app.post("/api/chat", async (req: Request, res: Response) => {
  const parseResult = chatSchema.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json(parseResult.error.format());
    return;
  }
  try {
    const { prompt, conversationId } = req.body;
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
      temperature: 0.4,
      max_output_tokens: 100,
      previous_response_id: conversations.get(conversationId),
    });
    res.json({ message: response.output_text });
  } catch (error) {
    res.status(500).json({ error: "Failed to get response from OpenAI" });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
