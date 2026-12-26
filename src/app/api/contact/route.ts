import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  description?: unknown;
  website?: unknown; // Honeypot field
}

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Silent honeypot check for automated spam bots
    if (asTrimmedString(body.website, 200).length > 0) {
      return NextResponse.json(
        { ok: true, message: "Thank you for reaching out to StackNova." },
        { status: 200 }
      );
    }

    const fullName = asTrimmedString(body.fullName, 120);
    const email = asTrimmedString(body.email, 180);
    const company = asTrimmedString(body.company, 140);
    const service = asTrimmedString(body.service, 120);
    const budget = asTrimmedString(body.budget, 80);
    const description = asTrimmedString(body.description, 3000);

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { ok: false, message: "Please choose the service you require." },
        { status: 400 }
      );
    }

    if (description.length < 15) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please include at least 15 characters describing your project.",
        },
        { status: 400 }
      );
    }

    // Integration hook: connect your email provider (Resend, Nodemailer/SMTP,
    // or webhook URL via environment variables) here to forward inquiries.
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          service,
          budget,
          description,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We validated your inquiry, but forwarding to the configured webhook failed. Please try again later.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: webhookUrl
          ? `Thank you, ${fullName}! Your project inquiry has been sent to StackNova.`
          : `Thank you, ${fullName}! Your inquiry passed validation. Connect CONTACT_WEBHOOK_URL or an email provider (e.g. Resend/SMTP) inside src/app/api/contact/route.ts to deliver messages directly to your inbox.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please review your form and try again.",
      },
      { status: 400 }
    );
  }
}

