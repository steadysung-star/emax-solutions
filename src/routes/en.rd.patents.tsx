import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./rd.patents";

export const Route = createFileRoute("/en/rd/patents")({
  component: Page,
  validateSearch: (s: Record<string, unknown>) => ({
    page: Number(s.page ?? 1) || 1,
  }),
  head: () => ({ meta: [{ title: "Patents | EMAX Solutions" }] }),
});
