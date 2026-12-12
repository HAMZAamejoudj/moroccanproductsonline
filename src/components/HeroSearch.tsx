"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { type Locale, localePath } from "@/lib/site";

interface HeroSearchProps {
  locale: Locale;
  placeholder: string;
  buttonLabel: string;
}

export function HeroSearch({ locale, placeholder, buttonLabel }: HeroSearchProps) {
  const router = useRouter();
  const [value, setValue] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    const target = trimmed
      ? `/products?search=${encodeURIComponent(trimmed)}`
      : "/products";
    router.push(localePath(locale, target));
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-xl items-center gap-2 rounded-full border border-[var(--color-border-warm)] bg-white p-1.5 shadow-sm focus-within:border-[var(--color-crimson)] transition-colors"
      role="search"
    >
      <Search className="h-4 w-4 text-[var(--color-stone-muted)] ms-3 shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent py-2.5 text-base text-[var(--color-obsidian)] placeholder:text-[var(--color-stone-muted)] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[var(--color-crimson)] px-5 py-2.5 text-base font-semibold text-white hover:bg-[var(--color-crimson-dark)] transition-colors"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
