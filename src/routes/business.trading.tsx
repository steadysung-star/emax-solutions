import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { MovedToAffiliate } from "@/components/MovedToAffiliate";

export const Route = createFileRoute("/business/trading")({
  component: Page,
  head: () => ({ meta: [{ title: "케미칼 트레이딩 | 이맥솔루션" }] }),
});

export function Page() {
  return (
    <SubPage section="business" currentTo="/business/biodiesel">
      <MovedToAffiliate />
    </SubPage>
  );
}
