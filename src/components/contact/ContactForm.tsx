"use client";

import { useState } from "react";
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
  email: "",
  businessName: "",
  message: "",
  website: "",
  hp: "",
};

export function ContactForm({
  mailtoHref,
  companyEmail,
}: {
  mailtoHref: string;
  companyEmail: string;
}) {
  const [values, setValues] = useState<ContactPayload>(initial);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [offerEmail, setOfferEmail] = useState(false);

  function update<K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseContactPayload(values);
    setErrors(parsed.errors);
    if (hasContactErrors(parsed.errors)) {
      setStatus("error");
      setOfferEmail(false);
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setOfferEmail(false);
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
        ok?: boolean;
        email?: string;
      };
      if (payload.ok === true && payload.status === "sent") {
        setStatus("sent");
        setMessage("Thank you. We received your inquiry and will be in touch.");
        setValues(initial);
        return;
      }
      setStatus("error");
      setOfferEmail(true);
      setMessage(payload.message ?? "The inquiry was not sent.");
    } catch {
      setStatus("error");
      setOfferEmail(true);
      setMessage("The inquiry was not sent.");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/40 bg-gold/10 px-5 py-6">
        <p className="text-sm leading-7 text-paper">{message}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      method="post"
      action="/api/contact"
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Name"
          name="fullName"
          value={values.fullName}
          error={errors.fullName}
          onChange={(value) => update("fullName", value)}
          required
          autoComplete="name"
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
          required
          autoComplete="email"
        />
      </div>
      <Field
        label="Business name"
        name="businessName"
        value={values.businessName}
        error={errors.businessName}
        onChange={(value) => update("businessName", value)}
        required
        autoComplete="organization"
      />
      <div>
        <Label htmlFor="message">What would you like help with?</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={inputClass(Boolean(errors.message))}
        />
        {errors.message ? <ErrorText>{errors.message}</ErrorText> : null}
      </div>
      <Field
        label="Website URL"
        name="website"
        type="url"
        value={values.website}
        error={errors.website}
        onChange={(value) => update("website", value)}
        optional
        autoComplete="url"
        placeholder="https://"
      />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="hp">Company site</label>
        <input
          id="hp"
          name="hp"
          tabIndex={-1}
          autoComplete="off"
          value={values.hp}
          onChange={(event) => update("hp", event.target.value)}
        />
      </div>
      {status === "error" && message ? (
        <p role="status" className="text-sm leading-6 text-[#e8b4b4]">
          {message}
          {offerEmail ? (
            <>
              {" "}
              Email{" "}
              <a
                href={mailtoHref}
                className="text-paper underline-offset-4 hover:text-gold hover:underline"
              >
                {companyEmail}
              </a>{" "}
              instead.
            </>
          ) : null}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send inquiry"}
        </Button>
      </div>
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
      {optional ? (
        <span className="ml-2 text-xs text-mist">Optional</span>
      ) : null}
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
  autoComplete,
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
  autoComplete?: string;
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
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass(Boolean(error))}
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
