import type { VercelRequest, VercelResponse } from "@vercel/node";
import { sendContactEmails } from "../server/mailer.js"; // .js: Vercel runs this file as native ESM

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }
  const { status, body } = await sendContactEmails(req.body);
  return res.status(status).json(body);
}
