"use client";

import { useState } from "react";
import { workflowStages } from "@/data/synthetic/workflow";
import { cn } from "@/lib/cn";

type Inquiry = {
  name: string;
  business: string;
  email: string;
  challenge: string;
};

const empty: Inquiry = {
  name: "",
  business: "",
  email: "",
  challenge: "",
};

export function WorkflowSimulator() {
  const [inquiry, setInquiry] = useState<Inquiry>(empty);
  const [step, setStep] = useState(-1);
  const [log, setLog] = useState<string[]>([]);
  const [error, setError] = useState("");

  const active = step >= 0;

  function start() {
    if (inquiry.name.length < 2 || inquiry.business.length < 2) {
      setError("Enter a name and business to start the simulation.");
      return;
    }
    if (!inquiry.email.includes("@")) {
      setError("Use a sample email address. Nothing will be sent.");
      return;
    }
    if (inquiry.challenge.length < 12) {
      setError("Add a short description of the challenge.");
      return;
    }
    setError("");
    setStep(0);
    setLog([
      `Captured inquiry for ${inquiry.business}. No external system was called.`,
    ]);
  }

  function advance() {
    if (step < 0 || step >= workflowStages.length - 1) return;
    const next = step + 1;
    setStep(next);
    setLog((current) => [
      `${workflowStages[next].title}: ${workflowStages[next].action} Simulation only.`,
      ...current,
    ]);
  }

  function reset() {
    setInquiry(empty);
    setStep(-1);
    setLog([]);
    setError("");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <form
          className="border border-navy/10 bg-white p-6"
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
        >
          <h2 className="font-serif text-2xl">Simulate an inquiry</h2>
          <p className="mt-2 text-sm text-navy/60">
            Sample values only. This does not create CRM records or send email.
          </p>
          <label className="mt-4 block text-sm">
            Name
            <input
              className="mt-1 min-h-11 w-full border border-navy/15 px-3"
              value={inquiry.name}
              onChange={(event) =>
                setInquiry((current) => ({ ...current, name: event.target.value }))
              }
            />
          </label>
          <label className="mt-4 block text-sm">
            Business
            <input
              className="mt-1 min-h-11 w-full border border-navy/15 px-3"
              value={inquiry.business}
              onChange={(event) =>
                setInquiry((current) => ({
                  ...current,
                  business: event.target.value,
                }))
              }
            />
          </label>
          <label className="mt-4 block text-sm">
            Email (not sent)
            <input
              className="mt-1 min-h-11 w-full border border-navy/15 px-3"
              value={inquiry.email}
              onChange={(event) =>
                setInquiry((current) => ({ ...current, email: event.target.value }))
              }
            />
          </label>
          <label className="mt-4 block text-sm">
            Challenge
            <textarea
              className="mt-1 w-full border border-navy/15 px-3 py-2"
              rows={4}
              value={inquiry.challenge}
              onChange={(event) =>
                setInquiry((current) => ({
                  ...current,
                  challenge: event.target.value,
                }))
              }
            />
          </label>
          {error ? <p className="mt-3 text-sm text-red-800">{error}</p> : null}
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="min-h-11 bg-navy px-4 text-sm text-paper">
              Start simulation
            </button>
            <button
              type="button"
              onClick={advance}
              disabled={!active || step >= workflowStages.length - 1}
              className="min-h-11 border border-navy px-4 text-sm disabled:opacity-40"
            >
              Advance stage
            </button>
            <button type="button" onClick={reset} className="min-h-11 px-4 text-sm underline">
              Reset
            </button>
          </div>
        </form>

        <div>
          <ol className="space-y-3">
            {workflowStages.map((stage, index) => (
              <li
                key={stage.id}
                className={cn(
                  "border p-4",
                  index === step
                    ? "border-gold bg-gold/10"
                    : index < step
                      ? "border-navy/20 bg-white"
                      : "border-navy/10 bg-white/60",
                )}
              >
                <p className="text-xs uppercase tracking-[0.14em] text-navy/45">
                  {String(index + 1).padStart(2, "0")} · {stage.system}
                </p>
                <h3 className="mt-1 font-serif text-xl">{stage.title}</h3>
                <p className="mt-1 text-sm leading-6 text-navy/70">{stage.summary}</p>
                {index === step ? (
                  <p className="mt-2 text-sm text-navy">{stage.action}</p>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="mt-6 border border-navy/10 bg-white p-4">
            <h3 className="text-sm uppercase tracking-[0.14em] text-navy/45">
              Simulation log
            </h3>
            {log.length === 0 ? (
              <p className="mt-2 text-sm text-navy/60">No stages have run yet.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm text-navy/70">
                {log.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
