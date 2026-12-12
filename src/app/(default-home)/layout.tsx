import type { ReactNode } from "react";
import LocaleLayout, { generateMetadata as localizedMetadata } from "../[locale]/layout";

// A separate root layout for / reuses the existing localized shell and metadata.
export function generateMetadata() {
  return localizedMetadata({ params: Promise.resolve({ locale: "en" }) });
}

export default function DefaultHomeLayout({ children }: { children: ReactNode }) {
  return <LocaleLayout params={Promise.resolve({ locale: "en" })}>{children}</LocaleLayout>;
}
