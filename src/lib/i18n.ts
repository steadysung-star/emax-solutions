import { useRouterState } from "@tanstack/react-router";

export type Locale = "ko" | "en";

export type Text = { ko: string; en: string };

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ko";
}

export function stripLocale(pathname: string) {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) {
    const rest = pathname.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname;
}

export function withLocale(path: string, locale: Locale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean === "/" ? "/en" : `/en${clean}`;
  return clean;
}

export function useLocale(): Locale {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return localeFromPath(pathname);
}

export function useBarePath() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return stripLocale(pathname);
}

export function t(locale: Locale, text: Text) {
  return locale === "en" ? text.en : text.ko;
}

export { AFFILIATES } from "@/ssot";
