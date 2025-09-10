import express from "express";
import type { Request, Response } from "express";
import { charController } from "./controllers/chat.controller";

const router = express.Router();

router.get("/api/hello", (req: Request, res: Response) => {
  res.send({ message: "Hello from the server!" });
});

router.post("/api/chat", charController.sendMessage);

export default router;
