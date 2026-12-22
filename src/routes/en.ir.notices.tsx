import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./ir.notices";

export const Route = createFileRoute("/en/ir/notices")({
  component: Page,
  head: () => ({ meta: [{ title: "Notices | EMAX Solutions" }] }),
});
