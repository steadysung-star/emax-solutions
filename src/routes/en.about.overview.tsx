import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.overview";

export const Route = createFileRoute("/en/about/overview")({
  component: Page,
  head: () => ({ meta: [{ title: "Overview | EMAX Solutions" }] }),
});
