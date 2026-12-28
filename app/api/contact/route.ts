import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PROFILE_CONFIG } from "@/lib/profile";
import { isValidEmail } from "@/lib/utils";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Message received." },
        { status: 200 }
      );
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 3000);

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (message.length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fix the highlighted validation errors.",
          errors,
        },
        { status: 400 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || PROFILE_CONFIG.contact.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      process.env.SMTP_USER?.trim() ||
      "onboarding@resend.dev";

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `kanagavel_sec Portfolio <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `[kanagavel_sec] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email service rejected the delivery request. Please contact directly via email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, message: "Your message has been delivered successfully." },
        { status: 200 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure = process.env.SMTP_SECURE === "true";

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"kanagavel_sec Portfolio" <${fromEmail}>`,
        to: toEmail,
        replyTo: email,
        subject: `[kanagavel_sec] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      });

      return NextResponse.json(
        { ok: true, message: "Your message has been delivered successfully." },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_PROVIDER_NOT_CONFIGURED",
        error: `Server email delivery is not configured yet in this environment. Please contact ${PROFILE_CONFIG.contact.email} directly.`,
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload or unexpected server error.",
      },
      { status: 500 }
    );
  }
}
