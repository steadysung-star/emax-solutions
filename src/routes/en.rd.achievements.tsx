import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./rd.achievements";

export const Route = createFileRoute("/en/rd/achievements")({
  component: Page,
  head: () => ({ meta: [{ title: "Key Results | EMAX Solutions" }] }),
});
