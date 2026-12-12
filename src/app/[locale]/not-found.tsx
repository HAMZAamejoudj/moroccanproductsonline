import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-pad bg-[var(--color-alabaster)]">
      <div className="container-main max-w-xl text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-crimson)]">
          404 — Page Not Found
        </p>
        <h1 className="text-4xl font-semibold text-[var(--color-obsidian)]">
          We Could Not Locate That Page
        </h1>
        <p className="text-sm text-[var(--color-stone-muted)]">
          Explore our Moroccan B2B product catalog or request a quotation directly from our Marrakesh export desk.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-obsidian)] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-obsidian)] px-6 py-3 text-sm font-semibold text-[var(--color-obsidian)]"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
