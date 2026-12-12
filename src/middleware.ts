import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALES, DEFAULT_LOCALE } from "@/lib/site";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip internal Next paths, API routes, static files, SEO root files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/favicon") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/llms.txt" ||
    pathname === "/favicon.ico" ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // The canonical English homepage has its own physical route.
  if (pathname === "/") return NextResponse.next();

  // If URL already starts with /en, redirect permanently to canonical unprefixed URL
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const stripped = pathname.replace(new RegExp(`^/${DEFAULT_LOCALE}(?=/|$)`), "") || "/";
    const url = request.nextUrl.clone();
    url.pathname = stripped;
    return NextResponse.redirect(url, 308);
  }

  // If URL starts with a non-default locale (/fr, /ar), pass through directly
  const hasLocale = LOCALES.some(
    (loc) => loc !== DEFAULT_LOCALE && (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`))
  );
  if (hasLocale) {
    return NextResponse.next();
  }

  // Rewrite unprefixed canonical URLs internally to /en/... with zero redirects
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
