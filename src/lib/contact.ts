import { site } from "@/config/site";

export type ContactPayload = {
  fullName: string;
  email: string;
  businessName: string;
  message: string;
  website: string;
  hp: string;
};

export type ContactFieldErrors = Partial<
  Record<Exclude<keyof ContactPayload, "hp">, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https?:\/\/)[^\s]+$/i;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim().slice(0, max);
}

export function isContactDeliveryConfigured(): boolean {
  const key =
    process.env.RESEND_API_KEY || process.env.CONTACT_PROVIDER_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.contact.email;
  return (
    process.env.CONTACT_SUBMISSIONS_ENABLED === "true" &&
    Boolean(key) &&
    Boolean(from) &&
    Boolean(to)
  );
}

export function getContactDestination(): string {
  return process.env.CONTACT_TO_EMAIL || site.contact.email;
}

export function parseContactPayload(input: unknown): {
  data: ContactPayload;
  errors: ContactFieldErrors;
} {
  const source = (input ?? {}) as Record<string, unknown>;
  const data: ContactPayload = {
    fullName: clean(source.fullName, 120),
    email: clean(source.email ?? source.businessEmail, 160).toLowerCase(),
    businessName: clean(source.businessName, 160),
    message: clean(source.message ?? source.challenge, 4000),
    website: clean(source.website, 200),
    hp: clean(source.hp, 200),
  };

  const errors: ContactFieldErrors = {};
  if (data.fullName.length < 2) errors.fullName = "Enter your name.";
  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = "Enter a valid work email.";
  }
  if (data.businessName.length < 2) {
    errors.businessName = "Enter the business name.";
  }
  if (data.message.length < 10) {
    errors.message = "Tell us a little about what you would like help with.";
  }
  if (data.website && !URL_PATTERN.test(data.website)) {
    errors.website = "Use a full URL starting with https://";
  }

  return { data, errors };
}

export function hasContactErrors(errors: ContactFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatInquiryEmail(data: ContactPayload): {
  subject: string;
  text: string;
} {
  const subject = data.businessName
    ? `Inquiry from ${data.fullName} · ${data.businessName}`
    : `Inquiry from ${data.fullName}`;

  const text = [
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Business: ${data.businessName || "(not provided)"}`,
    `Website: ${data.website || "(not provided)"}`,
    "",
    "What would you like help with?",
    data.message,
  ].join("\n");

  return { subject, text };
}
