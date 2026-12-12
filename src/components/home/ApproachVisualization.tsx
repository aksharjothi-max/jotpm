"use client";

import { useState } from "react";
import { methodologyStages } from "@/data/approach";
import { cn } from "@/lib/cn";

export function ApproachVisualization() {
  const [active, setActive] = useState(0);
  const current = methodologyStages[active];

  return (
    <div>
      <ol className="grid gap-3 sm:grid-cols-4">
        {methodologyStages.map((stage, index) => (
          <li key={stage.id}>
            <button
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "flex min-h-28 w-full flex-col items-start border px-4 py-4 text-left transition-colors",
                active === index
                  ? "border-gold bg-gold/10"
                  : "border-line bg-slate hover:border-gold/50",
              )}
              aria-pressed={active === index}
            >
              <span className="font-mono text-xs text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-3 font-serif text-xl text-paper">{stage.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="relative mt-2 hidden h-px bg-line sm:block" aria-hidden="true">
        <div
          className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-gold transition-all duration-300"
          style={{ left: `calc(${(active / 3) * 100}% - 4px)` }}
        />
      </div>
      <div className="mt-8 border border-line bg-navy-2/60 p-6 sm:p-8" aria-live="polite">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">{current.name}</p>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-paper">{current.summary}</p>
      </div>
    </div>
  );
}
