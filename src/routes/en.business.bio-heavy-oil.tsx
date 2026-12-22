import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./business.bio-heavy-oil";

export const Route = createFileRoute("/en/business/bio-heavy-oil")({
  component: Page,
  head: () => ({ meta: [{ title: "Bio Heavy Oil | EMAX Solutions" }] }),
});
