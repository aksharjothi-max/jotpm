import { interestAreas, type InterestArea } from "@/config/site";

export type ContactPayload = {
  fullName: string;
  businessName: string;
  businessEmail: string;
  website?: string;
  interest: InterestArea | "";
  challenge: string;
  budget?: string;
  timeline?: string;
  additional?: string;
};

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https?:\/\/)[^\s]+$/i;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim().slice(0, max);
}

export function parseContactPayload(input: unknown): {
  data: ContactPayload;
  errors: ContactFieldErrors;
} {
  const source = (input ?? {}) as Record<string, unknown>;
  const data: ContactPayload = {
    fullName: clean(source.fullName, 120),
    businessName: clean(source.businessName, 160),
    businessEmail: clean(source.businessEmail, 160).toLowerCase(),
    website: clean(source.website, 200),
    interest: clean(source.interest, 80) as ContactPayload["interest"],
    challenge: clean(source.challenge, 4000),
    budget: clean(source.budget, 80),
    timeline: clean(source.timeline, 80),
    additional: clean(source.additional, 2000),
  };

  const errors: ContactFieldErrors = {};
  if (data.fullName.length < 2) errors.fullName = "Enter your full name.";
  if (data.businessName.length < 2) errors.businessName = "Enter the business name.";
  if (!EMAIL_PATTERN.test(data.businessEmail)) {
    errors.businessEmail = "Enter a valid business email.";
  }
  if (data.website && !URL_PATTERN.test(data.website)) {
    errors.website = "Use a full URL starting with https://";
  }
  if (!interestAreas.includes(data.interest as InterestArea)) {
    errors.interest = "Select an area of interest.";
  }
  if (data.challenge.length < 20) {
    errors.challenge = "Describe the business challenge in at least a few sentences.";
  }

  return { data, errors };
}

export function hasContactErrors(errors: ContactFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
