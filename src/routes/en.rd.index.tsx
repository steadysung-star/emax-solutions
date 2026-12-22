import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./rd.index";

export const Route = createFileRoute("/en/rd/")({
  component: Page,
  head: () => ({ meta: [{ title: "R&D Center | EMAX Solutions" }] }),
});
