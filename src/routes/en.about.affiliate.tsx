import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.affiliate";

export const Route = createFileRoute("/en/about/affiliate")({
  component: Page,
  head: () => ({ meta: [{ title: "Affiliates | EMAX Solutions" }] }),
});
