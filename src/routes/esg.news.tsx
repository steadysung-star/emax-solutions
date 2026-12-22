import { createFileRoute } from "@tanstack/react-router";
import { LiveBoard } from "@/components/LiveBoard";
import { NEWS } from "@/ssot";

export const Route = createFileRoute("/esg/news")({
  component: Page,
  head: () => ({ meta: [{ title: "공지사항 | 이맥솔루션" }] }),
});

export function Page() {
  return <LiveBoard section="esg" currentTo="/esg/news" board="news" seed={NEWS} base="/esg/news" />;
}
