import { createFileRoute } from "@tanstack/react-router";
import { Page } from "./ir.notices.$id";
import { GONGGO } from "@/ssot";

export const Route = createFileRoute("/en/ir/notices/$id")({
  component: Page,
  head: ({ params }) => {
    const p = GONGGO.find((x) => x.id === params.id);
    return { meta: [{ title: `${p?.title ?? "Notice"} | EMAX Solutions` }] };
  },
});
