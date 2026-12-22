import { createFileRoute, useParams } from "@tanstack/react-router";
import { LivePost } from "@/components/LiveBoard";
import { GONGGO } from "@/ssot";

export const Route = createFileRoute("/ir/notices/$id")({
  component: Page,
  head: ({ params }) => {
    const p = GONGGO.find((x) => x.id === params.id);
    return { meta: [{ title: `${p?.title ?? "공고"} | 이맥솔루션` }] };
  },
});

export function Page() {
  const { id } = useParams({ strict: false }) as { id: string };
  return <LivePost section="ir" currentTo="/ir/notices" board="gonggo" id={id} seed={GONGGO} base="/ir/notices" />;
}
