"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

type View = "home" | "services" | "about" | "quote";
type QuoteStep = 1 | 2 | 3;

const nav: { id: View; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "quote", label: "Request a quote" },
];

export function NorthlineSite() {
  const [view, setView] = useState<View>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState<QuoteStep>(1);
  const [quote, setQuote] = useState({
    name: "",
    company: "",
    email: "",
    siteType: "Workshop",
    timing: "Flexible",
    notes: "",
  });
  const [complete, setComplete] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(next: View) {
    setView(next);
    setMenuOpen(false);
    if (next !== "quote") {
      setComplete(false);
      setStep(1);
    }
  }

  function nextStep() {
    if (step === 1 && (quote.name.length < 2 || quote.company.length < 2)) {
      setFormError("Enter a name and company.");
      return;
    }
    if (step === 2 && !quote.email.includes("@")) {
      setFormError("Enter a sample email. It will not be sent.");
      return;
    }
    setFormError("");
    if (step < 3) setStep((current) => (current + 1) as QuoteStep);
  }

  function finish() {
    if (quote.notes.length < 8) {
      setFormError("Describe the work in a sentence or two.");
      return;
    }
    setFormError("");
    setComplete(true);
  }

  return (
    <div className="mx-auto max-w-6xl overflow-hidden border border-navy/10 bg-[#f4efe6] text-[#1f2a1d]">
      <header className="flex items-center justify-between border-b border-[#1f2a1d]/15 px-5 py-4">
        <button type="button" onClick={() => go("home")} className="text-left">
          <span className="block font-serif text-xl">Northline Field Services</span>
          <span className="text-xs uppercase tracking-[0.16em] text-[#1f2a1d]/55">
            Fictional demonstration company
          </span>
        </button>
        <nav className="hidden gap-4 md:flex" aria-label="Northline">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={cn(
                "min-h-11 px-2 text-sm",
                view === item.id ? "underline decoration-[#b9a47e] underline-offset-4" : "",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center md:hidden"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Menu</span>
        </button>
      </header>
      {menuOpen ? (
        <div className="flex flex-col border-b border-[#1f2a1d]/15 px-5 py-3 md:hidden">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="min-h-11 text-left"
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}

      {view === "home" ? (
        <div className="grid gap-8 px-5 py-12 md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#1f2a1d]/55">
              Maintenance for working sites
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">
              Keep the floor, yard, and equipment in usable condition.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#1f2a1d]/75">
              Northline Field Services is a fictional small business created to
              demonstrate a professional website: clear services, a mobile menu,
              and a quote-request path that explains what happens next.
            </p>
            <button
              type="button"
              onClick={() => go("quote")}
              className="mt-8 min-h-11 bg-[#1f2a1d] px-5 text-sm text-[#f4efe6]"
            >
              Request a quote
            </button>
          </div>
          <aside className="bg-[#1f2a1d] p-6 text-[#f4efe6]">
            <p className="text-xs uppercase tracking-[0.16em] text-[#b9a47e]">
              Sample service area
            </p>
            <p className="mt-3 text-lg">Regional workshops and light industrial yards — demonstration geography only.</p>
          </aside>
        </div>
      ) : null}

      {view === "services" ? (
        <div className="px-5 py-12 md:px-10">
          <h2 className="font-serif text-3xl">Services</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Preventive equipment checks",
                body: "Scheduled inspections so small faults are found before they stop a shift.",
              },
              {
                title: "Yard and access maintenance",
                body: "Practical upkeep of access routes, storage areas, and outdoor working space.",
              },
              {
                title: "Workshop reset",
                body: "A defined punch-list for bringing a neglected shop floor back to a usable baseline.",
              },
            ].map((item) => (
              <li key={item.title} className="border border-[#1f2a1d]/15 p-5">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#1f2a1d]/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {view === "about" ? (
        <div className="px-5 py-12 md:px-10">
          <h2 className="font-serif text-3xl">About this demonstration</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#1f2a1d]/75">
            Northline is not a real company. There is no phone number, address,
            or staff. The pages exist to show information hierarchy, accessible
            labels, tap-sized controls, and a quote workflow a small team could
            actually run.
          </p>
        </div>
      ) : null}

      {view === "quote" ? (
        <div className="px-5 py-12 md:px-10">
          <h2 className="font-serif text-3xl">Quote-request workflow</h2>
          <p className="mt-2 text-sm text-[#1f2a1d]/60">
            Step {step} of 3. Nothing is emailed or stored on a server.
          </p>
          {complete ? (
            <div className="mt-8 max-w-xl border border-[#1f2a1d]/15 p-6">
              <h3 className="font-serif text-2xl">Demonstration complete</h3>
              <p className="mt-3 text-sm leading-7">
                In a production site, this would create an internal record and a
                human follow-up. Here, the request stays in this page so the
                path can be inspected without sending data.
              </p>
              <p className="mt-4 text-sm">
                {quote.company} · {quote.siteType} · {quote.timing}
              </p>
            </div>
          ) : (
            <div className="mt-8 max-w-xl space-y-4">
              {step === 1 ? (
                <>
                  <Field
                    label="Your name"
                    value={quote.name}
                    onChange={(value) => setQuote((current) => ({ ...current, name: value }))}
                  />
                  <Field
                    label="Company"
                    value={quote.company}
                    onChange={(value) => setQuote((current) => ({ ...current, company: value }))}
                  />
                </>
              ) : null}
              {step === 2 ? (
                <>
                  <Field
                    label="Email (not sent)"
                    value={quote.email}
                    onChange={(value) => setQuote((current) => ({ ...current, email: value }))}
                  />
                  <label className="block text-sm">
                    Site type
                    <select
                      className="mt-1 min-h-11 w-full border border-[#1f2a1d]/20 bg-transparent px-3"
                      value={quote.siteType}
                      onChange={(event) =>
                        setQuote((current) => ({ ...current, siteType: event.target.value }))
                      }
                    >
                      <option>Workshop</option>
                      <option>Yard</option>
                      <option>Mixed site</option>
                    </select>
                  </label>
                  <label className="block text-sm">
                    Timing
                    <select
                      className="mt-1 min-h-11 w-full border border-[#1f2a1d]/20 bg-transparent px-3"
                      value={quote.timing}
                      onChange={(event) =>
                        setQuote((current) => ({ ...current, timing: event.target.value }))
                      }
                    >
                      <option>Flexible</option>
                      <option>This month</option>
                      <option>Planning only</option>
                    </select>
                  </label>
                </>
              ) : null}
              {step === 3 ? (
                <label className="block text-sm">
                  What needs attention?
                  <textarea
                    className="mt-1 w-full border border-[#1f2a1d]/20 bg-transparent px-3 py-2"
                    rows={5}
                    value={quote.notes}
                    onChange={(event) =>
                      setQuote((current) => ({ ...current, notes: event.target.value }))
                    }
                  />
                </label>
              ) : null}
              {formError ? <p className="text-sm text-red-800">{formError}</p> : null}
              <div className="flex gap-3">
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="min-h-11 bg-[#1f2a1d] px-4 text-sm text-[#f4efe6]"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finish}
                    className="min-h-11 bg-[#1f2a1d] px-4 text-sm text-[#f4efe6]"
                  >
                    Finish demonstration
                  </button>
                )}
                {step > 1 ? (
                  <button
                    type="button"
                    className="min-h-11 px-4 text-sm underline"
                    onClick={() => setStep((current) => (current - 1) as QuoteStep)}
                  >
                    Back
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label htmlFor={id} className="block text-sm">
      {label}
      <input
        id={id}
        className="mt-1 min-h-11 w-full border border-[#1f2a1d]/20 bg-transparent px-3"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
