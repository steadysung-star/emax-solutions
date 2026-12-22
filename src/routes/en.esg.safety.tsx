import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./esg.safety";

export const Route = createFileRoute("/en/esg/safety")({
  component: Page,
  head: () => ({ meta: [{ title: "Safety | EMAX Solutions" }] }),
});
