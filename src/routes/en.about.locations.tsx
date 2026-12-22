import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./about.locations";

export const Route = createFileRoute("/en/about/locations")({
  component: Page,
  head: () => ({ meta: [{ title: "Locations | EMAX Solutions" }] }),
});
