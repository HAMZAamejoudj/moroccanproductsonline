"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

interface FaqAccordionProps {
  items: FaqItem[];
  showCategories?: boolean;
}

export function FaqAccordion({ items, showCategories = false }: FaqAccordionProps) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const visible =
    selectedCategory === "All"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  return (
    <div className="space-y-6">
      {showCategories && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[var(--color-crimson)] text-white"
                  : "bg-[var(--color-sand)] text-[var(--color-charcoal)] hover:bg-[var(--color-sand-deep)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-[var(--color-border-warm)] rounded-2xl border border-[var(--color-border-warm)] bg-white overflow-hidden">
        {visible.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start hover:bg-[var(--color-sand)]/50 transition-colors cursor-pointer"
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-gold)] mb-1">
                    {item.category}
                  </span>
                  <span className="font-serif-display text-xl font-semibold text-[var(--color-obsidian)]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[var(--color-crimson)] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm leading-relaxed text-[var(--color-stone-muted)]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
