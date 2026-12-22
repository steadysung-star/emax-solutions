import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./ir.disclosure";

export const Route = createFileRoute("/en/ir/disclosure")({
  component: Page,
  head: () => ({ meta: [{ title: "Disclosures | EMAX Solutions" }] }),
});
