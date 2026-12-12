import {
  activity,
  documents,
  invoices,
  messages,
  milestones,
  portalProject,
  tasks,
} from "@/data/synthetic/portal";
import { formatCurrency, formatDate } from "@/lib/format";

export function ClientPortalDemo() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <section className="border border-navy/10 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-navy/45">
            Project overview · public demonstration
          </p>
          <h2 className="mt-2 font-serif text-3xl">{portalProject.name}</h2>
          <p className="mt-2 text-sm text-navy/60">{portalProject.clientLabel}</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-navy/70">
            {portalProject.summary}
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
            <div>
              <dt className="text-navy/45">Status</dt>
              <dd>{portalProject.status}</dd>
            </div>
            <div>
              <dt className="text-navy/45">Start</dt>
              <dd>{formatDate(portalProject.startDate)}</dd>
            </div>
            <div>
              <dt className="text-navy/45">Target</dt>
              <dd>{formatDate(portalProject.targetDate)}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.12em] text-navy/45">
              <span>Milestone progress</span>
              <span>{portalProject.progress}%</span>
            </div>
            <div className="h-2 bg-navy/10">
              <div
                className="h-2 bg-gold"
                style={{ width: `${portalProject.progress}%` }}
              />
            </div>
          </div>
        </section>
        <section className="border border-navy/10 bg-navy p-6 text-paper">
          <h3 className="font-serif text-2xl">This is not a login.</h3>
          <p className="mt-3 text-sm leading-7 text-mist">
            There is no authentication, encryption boundary, or private client
            data. Treat every record on this page as synthetic sample content.
          </p>
        </section>
      </div>

      <section className="mt-8 border border-navy/10 bg-white p-6">
        <h3 className="font-serif text-2xl">Project timeline</h3>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {milestones.map((item) => (
            <li key={item.id} className="border-t border-navy/10 pt-4">
              <p className="text-xs uppercase tracking-[0.14em] text-navy/45">{item.status}</p>
              <p className="mt-2 font-medium">{item.name}</p>
              <p className="mt-1 text-sm text-navy/60">{formatDate(item.date)}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="border border-navy/10 bg-white p-6">
          <h3 className="font-serif text-2xl">Outstanding tasks</h3>
          <ul className="mt-4 divide-y divide-navy/10 text-sm">
            {tasks.map((task) => (
              <li key={task.id} className="py-3">
                <p className="font-medium">{task.title}</p>
                <p className="mt-1 text-navy/60">
                  {task.owner} · due {formatDate(task.due)} · {task.status}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="border border-navy/10 bg-white p-6">
          <h3 className="font-serif text-2xl">Sample invoices</h3>
          <ul className="mt-4 divide-y divide-navy/10 text-sm">
            {invoices.map((invoice) => (
              <li key={invoice.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <p className="font-medium">{invoice.id}</p>
                  <p className="mt-1 text-navy/60">{invoice.description}</p>
                </div>
                <div className="text-right">
                  <p>{formatCurrency(invoice.amount)}</p>
                  <p className="text-xs text-navy/50">{invoice.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="border border-navy/10 bg-white p-6">
          <h3 className="font-serif text-2xl">Document list</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {documents.map((doc) => (
              <li key={doc.id} className="flex justify-between gap-4 border-b border-navy/10 pb-3">
                <span>{doc.name}</span>
                <span className="text-navy/50">
                  {doc.type} · {formatDate(doc.updated)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="border border-navy/10 bg-white p-6">
          <h3 className="font-serif text-2xl">Recent activity</h3>
          <ul className="mt-4 space-y-4 text-sm leading-6">
            {activity.map((item) => (
              <li key={item.id}>
                <p className="text-xs text-navy/45">
                  {formatDate(item.date)} · {item.actor}
                </p>
                <p className="mt-1">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-8 border border-navy/10 bg-white p-6">
        <h3 className="font-serif text-2xl">Communication history</h3>
        <ul className="mt-4 space-y-4">
          {messages.map((item) => (
            <li
              key={item.id}
              className={`max-w-xl p-4 text-sm leading-6 ${
                item.from === "JotPM" ? "ml-auto bg-navy text-paper" : "bg-light"
              }`}
            >
              <p className="text-xs opacity-70">
                {item.from} · {formatDate(item.date)}
              </p>
              <p className="mt-2">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
