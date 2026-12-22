import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { MovedToAffiliate } from "@/components/MovedToAffiliate";

export const Route = createFileRoute("/business/maxsaver")({
  component: Page,
  head: () => ({ meta: [{ title: "MAXSAVER | 이맥솔루션" }] }),
});

export function Page() {
  return (
    <SubPage section="business" currentTo="/business/biodiesel">
      <MovedToAffiliate product="maxsaver" />
    </SubPage>
  );
}
