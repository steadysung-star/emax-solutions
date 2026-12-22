import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.ceo";

export const Route = createFileRoute("/en/about/ceo")({
  component: Page,
  head: () => ({ meta: [{ title: "CEO Greeting | EMAX Solutions" }] }),
});
