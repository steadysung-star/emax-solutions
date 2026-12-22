import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.organization";

export const Route = createFileRoute("/en/about/organization")({
  component: Page,
  head: () => ({ meta: [{ title: "Organization | EMAX Solutions" }] }),
});
