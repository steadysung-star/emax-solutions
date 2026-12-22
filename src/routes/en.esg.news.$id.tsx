import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./esg.news.$id";
import { NEWS } from "@/ssot";

export const Route = createFileRoute("/en/esg/news/$id")({
  component: Page,
  head: ({ params }) => {
    const p = NEWS.find((x) => x.id === params.id);
    return { meta: [{ title: `${p?.title ?? "News"} | EMAX Solutions` }] };
  },
});
