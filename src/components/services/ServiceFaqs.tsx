import type { FaqItem } from "@/data/servicePages";

export function ServiceFaqs({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="cursor-pointer list-none text-lg text-paper marker:content-none">
            <span className="flex items-start justify-between gap-4">
              {item.question}
              <span className="text-gold group-open:hidden">+</span>
              <span className="hidden text-gold group-open:inline">−</span>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-mist">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
