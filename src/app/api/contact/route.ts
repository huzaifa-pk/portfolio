import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic in-memory rate limit: max 5 messages per IP per 15-minute window
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipRequests.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidPayload(body: unknown): body is ContactPayload {
  if (typeof body !== "object" || body === null) return false;
  const candidate = body as Record<string, unknown>;
  return (
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    typeof candidate.message === "string" &&
    (candidate.website === undefined || typeof candidate.website === "string")
  );
}

/**
 * POST /api/contact
 * Sends contact form messages to muhammadhuzaifaaw@gmail.com via Gmail SMTP.
 *
 * Required environment variables in `.env.local` (never exposed to client):
 *   GMAIL_USER=muhammadhuzaifaaw@gmail.com
 *   GMAIL_APP_PASSWORD=<16-char Google App Password>
 *   CONTACT_TO=muhammadhuzaifaaw@gmail.com
 */
export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  if (!isValidPayload(rawBody)) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  // Honeypot check: silently succeed so bots stop probing
  if (rawBody.website && rawBody.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        message: "Thanks for reaching out! Your message has been received.",
      },
      { status: 200 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  const name = rawBody.name.trim();
  const email = rawBody.email.trim();
  const message = rawBody.message.trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid name (2-120 characters)." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Message must be between 10 and 3000 characters." },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER?.trim() ?? "";
  const gmailPass = (process.env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");
  const contactTo =
    process.env.CONTACT_TO?.trim() || "muhammadhuzaifaaw@gmail.com";

  if (
    !gmailUser ||
    !gmailPass ||
    gmailPass.startsWith("your-16-character")
  ) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Email delivery is not configured yet (add GMAIL_APP_PASSWORD to .env.local and restart the server). Please use the Open Email App button below.",
      },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: contactTo,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `New message from your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0a0a0f;color:#f1f5f9;border-radius:16px;border:1px solid #1e293b;">
          <h2 style="margin:0 0 12px;color:#00f0ff;">New Portfolio Message</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#38bdf8;">${safeEmail}</a></p>
          <hr style="border:none;border-top:1px solid #334155;margin:16px 0;" />
          <p style="margin:0;line-height:1.6;color:#e2e8f0;">${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Message sent! Thanks for reaching out — I'll reply soon.",
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("[Contact SMTP Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Failed to deliver email via Gmail SMTP. Please try again or use the Open Email App button below.",
      },
      { status: 500 },
    );
  }
}
