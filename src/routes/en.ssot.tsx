import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./ssot";

export const Route = createFileRoute("/en/ssot")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Master data | EMAX Solutions" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
