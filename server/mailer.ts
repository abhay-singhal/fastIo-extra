import nodemailer, { type Transporter } from "nodemailer";

/**
 * Contact-form mail, shared by the Express route (dev server, Netlify) and
 * the Vercel function in api/contact.ts. SMTP credentials come from
 * EMAIL_USER / EMAIL_PASSWORD (GoDaddy SMTP).
 */

const BUSINESS_EMAIL = "business@fastio.in";
const LIMITS = { name: 120, email: 254, company: 160, message: 5000 };

let transporter: Transporter | null = null;
function getTransporter() {
  transporter ??= nodemailer.createTransport({
    host: "smtpout.secureserver.net",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || BUSINESS_EMAIL,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  return transporter;
}

const esc = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );

/** Renders the optional project-estimator snapshot attached to an enquiry. */
function renderEstimate(estimate: unknown): string {
  if (!estimate || typeof estimate !== "object") return "";
  const e = estimate as Record<string, unknown>;
  const services = Array.isArray(e.services) ? e.services.map(esc).join(", ") : "";
  const row = (label: string, value: unknown) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#64748b;">${label}</td><td style="padding:4px 0;"><strong>${esc(value)}</strong></td></tr>`;
  return `
    <div style="margin-top: 16px; padding: 14px; border-radius: 8px; border: 1px solid #c7d2fe; background: #eef2ff;">
      <p style="margin: 0 0 8px 0; font-weight: 600; color: #4338ca;">Project estimate (from estimator)</p>
      <table style="font-size: 14px; border-collapse: collapse;">
        ${row("Services", services)}
        ${row("Complexity", e.complexity)}
        ${row("Urgency", e.urgency)}
        ${row("Budget", `${esc(e.budget)} (${esc(e.currency)})`)}
        ${row("Timeline", e.timeline)}
        ${row("Team size", e.team)}
        ${row("Budget fit", e.budgetFit)}
      </table>
    </div>`;
}

export interface ContactResult {
  status: number;
  body: { ok: boolean; error?: string };
}

export async function sendContactEmails(input: unknown): Promise<ContactResult> {
  const { name, email, company, message, estimate } = (input ?? {}) as Record<string, unknown>;

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
      !name.trim() || !email.trim() || !message.trim()) {
    return { status: 400, body: { ok: false, error: "Missing required fields" } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > LIMITS.email) {
    return { status: 400, body: { ok: false, error: "Invalid email format" } };
  }
  if (name.length > LIMITS.name || message.length > LIMITS.message ||
      (typeof company === "string" && company.length > LIMITS.company)) {
    return { status: 400, body: { ok: false, error: "Message is too long" } };
  }

  const safeName = esc(name);
  const safeEmail = esc(email);
  const safeCompany = typeof company === "string" && company.trim() ? esc(company) : "Not provided";
  const safeMessage = esc(message).replace(/\n/g, "<br>");
  // Header values must not carry line breaks.
  const subjectName = name.replace(/[\r\n]+/g, " ").slice(0, LIMITS.name);

  try {
    const mail = getTransporter();
    await Promise.all([
      mail.sendMail({
        from: `"FastIO" <${BUSINESS_EMAIL}>`,
        to: BUSINESS_EMAIL,
        replyTo: email,
        subject: `New enquiry from ${subjectName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #6366F1; border-bottom: 2px solid #6366F1; padding-bottom: 10px;">New contact form enquiry</h2>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #06B6D4;">${safeEmail}</a></p>
              <p><strong>Company:</strong> ${safeCompany}</p>
              ${renderEstimate(estimate)}
              <div style="margin-top: 20px;">
                <p><strong>Message:</strong></p>
                <div style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #6366F1;">${safeMessage}</div>
              </div>
            </div>
            <p style="color: #64748b; font-size: 12px; text-align: center;">Reply to this email to answer ${safeName} directly. Sent from the fastio.in contact form, ${new Date().toUTCString()}.</p>
          </div>`,
      }),
      // Acknowledgement to the sender. It deliberately does not echo their
      // message, so the form can't be used to send arbitrary text to others.
      mail.sendMail({
        from: `"FastIO" <${BUSINESS_EMAIL}>`,
        to: email,
        subject: "Thanks for contacting FastIO",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="text-align: center; padding: 20px 0; background: linear-gradient(135deg, #6366F1, #06B6D4); color: white; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">FastIO</h1>
            </div>
            <div style="padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
              <h2 style="color: #1e293b; margin-top: 0;">Hi ${safeName},</h2>
              <p>Thanks for getting in touch. We've received your enquiry and will reply within one business day.</p>
              <p>If it's urgent, write to us at <a href="mailto:${BUSINESS_EMAIL}">${BUSINESS_EMAIL}</a>.</p>
              <p>Best regards,<br><strong>The FastIO team</strong></p>
            </div>
          </div>`,
      }),
    ]);
    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error("Contact email failed:", error);
    return {
      status: 500,
      body: { ok: false, error: `Failed to send email. Please write to us at ${BUSINESS_EMAIL}` },
    };
  }
}
