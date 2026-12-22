import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./esg.environment";

export const Route = createFileRoute("/en/esg/environment")({
  component: Page,
  head: () => ({ meta: [{ title: "Environment | EMAX Solutions" }] }),
});
