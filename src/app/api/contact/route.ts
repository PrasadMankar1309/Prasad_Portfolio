import { NextResponse } from "next/server";
import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL;
const RECIPIENT_EMAIL = process.env.RESEND_TO_EMAIL || "prasadmankar153@gmail.com";

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rateLimitStore = new Map<string, { count: number; firstRequestAt: number; lastRequestAt: number }>();
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 5;
const MIN_SUBMIT_INTERVAL_MS = 15 * 1000; // 15 seconds

const getClientIp = (request: Request) => {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
};

const validateString = (value: unknown) => {
  return typeof value === "string" ? value.trim() : "";
};

export async function POST(request: Request) {
  const now = Date.now();
  const ip = getClientIp(request);
  const existing = rateLimitStore.get(ip);

  if (existing) {
    const age = now - existing.firstRequestAt;
    const sinceLast = now - existing.lastRequestAt;

    if (sinceLast < MIN_SUBMIT_INTERVAL_MS) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few seconds before trying again." },
        { status: 429 }
      );
    }

    if (age < WINDOW_MS && existing.count >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { error: "Rate limit reached. Try again later." },
        { status: 429 }
      );
    }

    if (age >= WINDOW_MS) {
      rateLimitStore.set(ip, { count: 1, firstRequestAt: now, lastRequestAt: now });
    } else {
      rateLimitStore.set(ip, {
        count: existing.count + 1,
        firstRequestAt: existing.firstRequestAt,
        lastRequestAt: now,
      });
    }
  } else {
    rateLimitStore.set(ip, { count: 1, firstRequestAt: now, lastRequestAt: now });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, message, botField } = body as Record<string, unknown>;

  if (validateString(botField).length > 0) {
    return NextResponse.json({ error: "Spam detected." }, { status: 400 });
  }

  const cleanName = validateString(name);
  const cleanEmail = validateString(email);
  const cleanSubject = validateString(subject);
  const cleanMessage = validateString(message);

  if (cleanName.length < 2 || cleanName.length > 60) {
    return NextResponse.json({ error: "Name must be between 2 and 60 characters." }, { status: 400 });
  }

  if (!EMAIL_REGEX.test(cleanEmail)) {
    return NextResponse.json({ error: "Email must be valid." }, { status: 400 });
  }

  if (cleanSubject.length < 5 || cleanSubject.length > 120) {
    return NextResponse.json({ error: "Subject must be between 5 and 120 characters." }, { status: 400 });
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 1200) {
    return NextResponse.json({ error: "Message must be between 10 and 1200 characters." }, { status: 400 });
  }

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !resend) {
    return NextResponse.json(
      { error: "Email configuration is incomplete. Please set RESEND_API_KEY and RESEND_FROM_EMAIL." },
      { status: 500 }
    );
  }

  const emailBody = `----------------------------------------
New Portfolio Contact Message

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}

----------------------------------------`;

  try {
    await resend.emails.send({
      from: `Portfolio Contact <${RESEND_FROM_EMAIL}>`,
      to: RECIPIENT_EMAIL,
      replyTo: cleanEmail,
      subject: `New Portfolio Contact Message: ${cleanSubject}`,
      text: emailBody,
      html: `<div style="font-family:system-ui, sans-serif; line-height:1.6; color:#111">
        <p>----------------------------------------</p>
        <p><strong>New Portfolio Contact Message</strong></p>
        <p>Name: ${cleanName}</p>
        <p>Email: ${cleanEmail}</p>
        <p>Subject: ${cleanSubject}</p>
        <p>&nbsp;</p>
        <p><strong>Message:</strong></p>
        <p>${cleanMessage.replace(/\n/g, "<br />")}</p>
        <p>&nbsp;</p>
        <p>----------------------------------------</p>
      </div>`,
    });
  } catch (error: unknown) {
    console.error("Resend email error:", error);
    const message =
      error && typeof error === "object" && "message" in error && typeof (error as any).message === "string"
        ? (error as any).message
        : "Failed to send email. Please try again later.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
