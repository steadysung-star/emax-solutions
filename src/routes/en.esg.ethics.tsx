import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./esg.ethics";

export const Route = createFileRoute("/en/esg/ethics")({
  component: Page,
  head: () => ({ meta: [{ title: "Ethics | EMAX Solutions" }] }),
});
