import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./business.biodiesel";

export const Route = createFileRoute("/en/business/biodiesel")({
  component: Page,
  head: () => ({ meta: [{ title: "Biodiesel | EMAX Solutions" }] }),
});
