import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { MovedToAffiliate } from "@/components/MovedToAffiliate";

export const Route = createFileRoute("/business/fuel-additives")({
  component: Page,
  head: () => ({ meta: [{ title: "석유제품 첨가제 | 이맥솔루션" }] }),
});

export function Page() {
  return (
    <SubPage section="business" currentTo="/business/biodiesel">
      <MovedToAffiliate />
    </SubPage>
  );
}
