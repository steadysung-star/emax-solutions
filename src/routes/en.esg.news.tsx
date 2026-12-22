import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./esg.news";

export const Route = createFileRoute("/en/esg/news")({
  component: Page,
  head: () => ({ meta: [{ title: "News | EMAX Solutions" }] }),
});
