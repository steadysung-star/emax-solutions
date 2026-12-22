import { createFileRoute } from "@tanstack/react-router";
import { LiveBoard } from "@/components/LiveBoard";
import { GONGGO } from "@/ssot";

export const Route = createFileRoute("/ir/notices")({
  component: Page,
  head: () => ({ meta: [{ title: "공고 | 이맥솔루션" }] }),
});

export function Page() {
  return <LiveBoard section="ir" currentTo="/ir/notices" board="gonggo" seed={GONGGO} base="/ir/notices" />;
}
