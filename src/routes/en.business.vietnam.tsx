import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./business.vietnam";

export const Route = createFileRoute("/en/business/vietnam")({
  component: Page,
  head: () => ({ meta: [{ title: "Vietnam | EMAX Solutions" }] }),
});
