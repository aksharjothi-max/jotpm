"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatDate } from "@/lib/format";
import { insightCategories } from "@/types";
import type { InsightArticle } from "@/types";
import { cn } from "@/lib/cn";

export function InsightsIndex({ articles }: { articles: InsightArticle[] }) {
  const [category, setCategory] = useState<string>("All");
  const filtered = useMemo(
    () =>
      category === "All"
        ? articles
        : articles.filter((article) => article.category === category),
    [articles, category],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["All", ...insightCategories].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={cn(
              "min-h-10 border px-3 text-xs uppercase tracking-[0.14em]",
              category === item
                ? "border-gold bg-gold/10 text-gold"
                : "border-line text-mist hover:text-paper",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-10 text-mist">No draft articles in this category yet.</p>
      ) : (
        <ul className="mt-10 divide-y divide-line">
          {filtered.map((article) => (
            <li key={article.slug} className="py-8">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">
                {article.category}
                {article.featured ? " · Featured" : ""} · Draft · {article.readingTimeMinutes} min
              </p>
              <h2 className="mt-3 font-serif text-2xl text-paper">
                <Link href={`/insights/${article.slug}`} className="hover:text-gold">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-mist">{article.excerpt}</p>
              <p className="mt-3 text-xs text-mist">{formatDate(article.date)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
