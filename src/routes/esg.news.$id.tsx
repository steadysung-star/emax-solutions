import { createFileRoute, useParams } from "@tanstack/react-router";
import { LivePost } from "@/components/LiveBoard";
import { NEWS } from "@/ssot";

export const Route = createFileRoute("/esg/news/$id")({
  component: Page,
  head: ({ params }) => {
    const p = NEWS.find((x) => x.id === params.id);
    return { meta: [{ title: `${p?.title ?? "공지사항"} | 이맥솔루션` }] };
  },
});

export function Page() {
  const { id } = useParams({ strict: false }) as { id: string };
  return <LivePost section="esg" currentTo="/esg/news" board="news" id={id} seed={NEWS} base="/esg/news" />;
}
