import type { Request, Response } from "express";
import z from "zod";
import { chatService } from "../services/chat.service";

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt is required")
    .max(500, "Prompt is too long"),
  conversationId: z.string().uuid(),
});

export const charController = {
  async sendMessage(req: Request, res: Response) {
    const parseResult = chatSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json(parseResult.error.format());
      return;
    }
    // Only set Content-Type for streaming. Do NOT set Content-Length or Transfer-Encoding.
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    try {
      const { prompt, conversationId } = req.body;
      await chatService.sendMessageStream(
        prompt,
        conversationId,
        (token: string) => {
          res.write(token);
        },
      );
      res.end();
    } catch (error) {
      console.log("Error in chatController.sendMessage:", error);
      res.status(500).end("Failed to get response from OpenAI");
    }
  },
};
