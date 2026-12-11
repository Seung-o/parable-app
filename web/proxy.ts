import { NextResponse, type NextRequest } from "next/server";

import { LOCALE_COOKIE, hasLocale, matchLocale } from "@/lib/i18n";

/** `/` → `/ko` or `/en`: a language the visitor picked earlier wins, then the browser's Accept-Language. */
export function proxy(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = saved && hasLocale(saved) ? saved : matchLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  matcher: ["/"],
};
