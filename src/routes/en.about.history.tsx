import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.history";

export const Route = createFileRoute("/en/about/history")({
  component: Page,
  head: () => ({ meta: [{ title: "History | EMAX Solutions" }] }),
});
