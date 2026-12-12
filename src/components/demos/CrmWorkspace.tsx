"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  CRM_STORAGE_KEY,
  crmSeed,
  pipelineStages,
  type CrmRecord,
  type PipelineStage,
} from "@/data/synthetic/crm";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/cn";

const CRM_EVENT = "jotpm-crm-change";
const seedJson = JSON.stringify(crmSeed);

function readStorage(): string {
  try {
    return window.localStorage.getItem(CRM_STORAGE_KEY) ?? seedJson;
  } catch {
    return seedJson;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CRM_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CRM_EVENT, callback);
  };
}

function writeRecords(next: CrmRecord[]) {
  window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CRM_EVENT));
}

function parseRecords(raw: string): CrmRecord[] {
  try {
    const parsed = JSON.parse(raw) as CrmRecord[];
    return Array.isArray(parsed) ? parsed : crmSeed;
  } catch {
    return crmSeed;
  }
}

export function CrmWorkspace() {
  const raw = useSyncExternalStore(subscribe, readStorage, () => seedJson);
  const records = parseRecords(raw);
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<PipelineStage | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(crmSeed[0]?.id ?? "");
  const [note, setNote] = useState("");

  function setRecords(updater: (current: CrmRecord[]) => CrmRecord[]) {
    writeRecords(updater(records));
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((record) => {
      if (stageFilter !== "all" && record.stage !== stageFilter) return false;
      if (!q) return true;
      return `${record.company} ${record.contactName} ${record.source} ${record.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, records, stageFilter]);

  const selected = records.find((record) => record.id === selectedId) ?? filtered[0];

  function updateSelected(patch: Partial<CrmRecord>) {
    if (!selected) return;
    setRecords((current) =>
      current.map((record) =>
        record.id === selected.id ? { ...record, ...patch } : record,
      ),
    );
  }

  function addNote() {
    if (!selected || note.trim().length < 3) return;
    const entry = {
      id: `n-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      body: note.trim(),
    };
    updateSelected({ notes: [entry, ...selected.notes] });
    setNote("");
  }

  function resetDemo() {
    writeRecords(crmSeed);
    setSelectedId(crmSeed[0]?.id ?? "");
    setQuery("");
    setStageFilter("all");
    setNote("");
  }

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-navy/45">
            Local demonstration · no email is sent
          </p>
          <h2 className="mt-2 font-serif text-3xl">Inquiry workspace</h2>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="min-h-11 border border-navy px-4 text-sm"
        >
          Reset demonstration
        </button>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          className="min-h-11 flex-1 border border-navy/15 px-3"
          placeholder="Search company, contact, or source"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          className="min-h-11 border border-navy/15 px-3"
          value={stageFilter}
          onChange={(event) => setStageFilter(event.target.value as PipelineStage | "all")}
        >
          <option value="all">All stages</option>
          {pipelineStages.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-x-auto pb-2">
          <p className="mb-2 text-xs text-navy/50">
            Pipeline board — scroll sideways to see every stage, including Closed.
          </p>
          <div className="flex min-w-[52rem] gap-3">
            {pipelineStages.map((stage) => {
              const cards = filtered.filter((record) => record.stage === stage);
              return (
                <div key={stage} className="w-44 shrink-0 bg-white p-3">
                  <p className="text-xs uppercase tracking-[0.12em] text-navy/45">
                    {stage}
                  </p>
                  <p className="mt-1 text-xs text-navy/50">{cards.length}</p>
                  <div className="mt-3 space-y-2">
                    {cards.map((record) => (
                      <button
                        key={record.id}
                        type="button"
                        onClick={() => setSelectedId(record.id)}
                        className={cn(
                          "w-full border p-3 text-left text-sm",
                          selected?.id === record.id
                            ? "border-gold bg-gold/10"
                            : "border-navy/10",
                        )}
                      >
                        <span className="block font-medium">{record.company}</span>
                        <span className="mt-1 block text-xs text-navy/60">
                          {formatCurrency(record.estimatedValue)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {selected ? (
          <aside className="border border-navy/10 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-navy/45">
              Customer details
            </p>
            <h3 className="mt-2 font-serif text-2xl">{selected.company}</h3>
            <p className="mt-1 text-sm text-navy/70">
              {selected.contactName} · {selected.email}
            </p>
            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt>Lead source</dt>
                <dd>{selected.source}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Estimated value</dt>
                <dd>{formatCurrency(selected.estimatedValue)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Follow-up</dt>
                <dd>{selected.nextFollowUp}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Owner</dt>
                <dd>{selected.owner}</dd>
              </div>
            </dl>
            <label className="mt-5 block text-sm">
              Pipeline stage
              <select
                className="mt-2 min-h-11 w-full border border-navy/15 px-3"
                value={selected.stage}
                onChange={(event) =>
                  updateSelected({ stage: event.target.value as PipelineStage })
                }
              >
                {pipelineStages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm">
              Status
              <select
                className="mt-2 min-h-11 w-full border border-navy/15 px-3"
                value={selected.status}
                onChange={(event) =>
                  updateSelected({
                    status: event.target.value as CrmRecord["status"],
                  })
                }
              >
                {["Open", "Waiting", "Won", "Declined"].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <div className="mt-6">
              <p className="text-sm font-medium">Sample notes</p>
              <div className="mt-3 flex gap-2">
                <input
                  className="min-h-11 flex-1 border border-navy/15 px-3 text-sm"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Add a note (stays in this browser)"
                />
                <button
                  type="button"
                  onClick={addNote}
                  className="min-h-11 bg-navy px-4 text-sm text-paper"
                >
                  Add
                </button>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                {selected.notes.map((item) => (
                  <li key={item.id} className="border-t border-navy/10 pt-3">
                    <span className="block text-xs text-navy/45">{item.date}</span>
                    {item.body}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        ) : (
          <p className="text-sm text-navy/60">No records match this filter.</p>
        )}
      </div>
    </div>
  );
}
