import { NextResponse } from "next/server";
import { launch } from "@/config/site";
import {
  hasContactErrors,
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

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        status: "rate_limited",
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

  const submissionsEnabled =
    launch.contactSubmissionsEnabled &&
    process.env.CONTACT_SUBMISSIONS_ENABLED === "true" &&
    Boolean(process.env.CONTACT_TO_EMAIL);

  if (!submissionsEnabled) {
    return NextResponse.json(
      {
        ok: false,
        status: "preview",
        message:
          "Contact submissions are in a development preview state. No message was sent, stored, or emailed.",
        received: {
          interest: data.interest,
          hasChallenge: data.challenge.length > 0,
        },
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      ok: false,
      status: "unconfigured",
      message: "An email provider is not configured.",
    },
    { status: 503 },
  );
}
