import type { RequestHandler } from "express";
import { sendContactEmails } from "../mailer";

export const handleContact: RequestHandler = async (req, res) => {
  const { status, body } = await sendContactEmails(req.body);
  res.status(status).json(body);
};
