import { NextResponse } from "next/server";
import { site } from "@/config/site";
import {
  formatInquiryEmail,
  getContactDestination,
  hasContactErrors,
  isContactDeliveryConfigured,
  parseContactPayload,
} from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

async function deliverInquiry(data: {
  email: string;
  subject: string;
  text: string;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const apiKey =
    process.env.RESEND_API_KEY || process.env.CONTACT_PROVIDER_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = getContactDestination();

  if (!apiKey || !from || !to) {
    return { ok: false, message: "Email delivery is not configured." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: data.subject,
      text: data.text,
    }),
  });

  if (!response.ok) {
    return {
      ok: false,
      message: "The inquiry could not be delivered.",
    };
  }

  return { ok: true };
}

function unsentResponse(status: string, extra?: Record<string, unknown>) {
  return NextResponse.json(
    {
      ok: false,
      status,
      email: site.contact.email,
      message: "The inquiry was not sent.",
      ...extra,
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        status: "rate_limited",
        email: site.contact.email,
        message: "Too many attempts. Wait a few minutes and try again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, status: "invalid", message: "The form could not be read." },
      { status: 400 },
    );
  }

  const { data, errors } = parseContactPayload(body);
  if (hasContactErrors(errors)) {
    return NextResponse.json(
      { ok: false, status: "invalid", errors },
      { status: 400 },
    );
  }

  if (data.hp) {
    return unsentResponse("ignored");
  }

  if (!isContactDeliveryConfigured()) {
    return unsentResponse("unconfigured");
  }

  const { subject, text } = formatInquiryEmail(data);
  const result = await deliverInquiry({
    email: data.email,
    subject,
    text,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        status: "delivery_failed",
        email: site.contact.email,
        message: result.message,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, status: "sent" });
}
