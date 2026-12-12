"use client";

import { useMemo, useState } from "react";
import { interestAreas } from "@/config/site";
import {
  hasContactErrors,
  parseContactPayload,
  type ContactFieldErrors,
  type ContactPayload,
} from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const initial: ContactPayload = {
  fullName: "",
  businessName: "",
  businessEmail: "",
  website: "",
  interest: "",
  challenge: "",
  budget: "",
  timeline: "",
  additional: "",
};

export function ContactForm({ defaultInterest }: { defaultInterest?: string }) {
  const starting = useMemo<ContactPayload>(
    () => ({
      ...initial,
      interest: interestAreas.includes(defaultInterest as (typeof interestAreas)[number])
        ? (defaultInterest as ContactPayload["interest"])
        : "",
    }),
    [defaultInterest],
  );
  const [values, setValues] = useState<ContactPayload>(starting);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "preview" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  function update<K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseContactPayload(values);
    setErrors(parsed.errors);
    if (hasContactErrors(parsed.errors)) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json()) as {
        message?: string;
        status?: string;
      };
      if (payload.status === "preview" || response.status === 503) {
        setStatus("preview");
        setMessage(
          payload.message ??
            "This form is in a development preview state. No message was sent.",
        );
        return;
      }
      setStatus("error");
      setMessage(payload.message ?? "The inquiry could not be sent.");
    } catch {
      setStatus("error");
      setMessage("The inquiry could not be sent. Check your connection and try again.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      method="post"
      action="/api/contact"
      className="space-y-6"
    >
      <div className="border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
        Development preview. Submissions are validated but not delivered until an
        approved email service is configured.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Full name"
          name="fullName"
          value={values.fullName}
          error={errors.fullName}
          onChange={(value) => update("fullName", value)}
          required
        />
        <Field
          label="Business name"
          name="businessName"
          value={values.businessName}
          error={errors.businessName}
          onChange={(value) => update("businessName", value)}
          required
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Business email"
          name="businessEmail"
          type="email"
          value={values.businessEmail}
          error={errors.businessEmail}
          onChange={(value) => update("businessEmail", value)}
          required
        />
        <Field
          label="Website"
          name="website"
          value={values.website ?? ""}
          error={errors.website}
          onChange={(value) => update("website", value)}
          optional
          placeholder="https://"
        />
      </div>
      <div>
        <Label htmlFor="interest" optional={false}>
          Area of interest
        </Label>
        <select
          id="interest"
          name="interest"
          required
          value={values.interest}
          onChange={(event) => update("interest", event.target.value as ContactPayload["interest"])}
          className={inputClass(Boolean(errors.interest))}
        >
          <option value="">Select one</option>
          {interestAreas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
        {errors.interest ? <ErrorText>{errors.interest}</ErrorText> : null}
      </div>
      <div>
        <Label htmlFor="challenge">Description of the business challenge</Label>
        <textarea
          id="challenge"
          name="challenge"
          required
          rows={6}
          value={values.challenge}
          onChange={(event) => update("challenge", event.target.value)}
          className={inputClass(Boolean(errors.challenge))}
        />
        {errors.challenge ? <ErrorText>{errors.challenge}</ErrorText> : null}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Estimated project budget"
          name="budget"
          value={values.budget ?? ""}
          onChange={(value) => update("budget", value)}
          optional
        />
        <Field
          label="Desired timeline"
          name="timeline"
          value={values.timeline ?? ""}
          onChange={(value) => update("timeline", value)}
          optional
        />
      </div>
      <div>
        <Label htmlFor="additional" optional>
          Additional information
        </Label>
        <textarea
          id="additional"
          name="additional"
          rows={4}
          value={values.additional ?? ""}
          onChange={(event) => update("additional", event.target.value)}
          className={inputClass(false)}
        />
      </div>
      {message ? (
        <p
          role="status"
          className={cn(
            "text-sm leading-6",
            status === "preview" ? "text-gold" : "text-[#e8b4b4]",
          )}
        >
          {message}
        </p>
      ) : null}
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Checking…" : "Submit inquiry"}
      </Button>
    </form>
  );
}

function Label({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm text-paper">
      {children}
      {optional ? <span className="ml-2 text-xs text-mist">Optional</span> : null}
    </label>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  required,
  optional,
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass(Boolean(error))}
        autoComplete="on"
      />
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-sm text-[#e8b4b4]">{children}</p>;
}

function inputClass(invalid: boolean) {
  return cn(
    "min-h-11 w-full border bg-navy px-3 text-sm text-paper placeholder:text-mist/50",
    invalid ? "border-[#e8b4b4]" : "border-line",
  );
}
