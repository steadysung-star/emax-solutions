import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { OrgChart } from "@/components/OrgChart";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/about/organization")({
  component: Page,
  head: () => ({ meta: [{ title: "조직도 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  return (
    <SubPage section="about" currentTo="/about/organization" wide>
      <div className="contain">
        <div className="sub-title">
          <h3>{locale === "en" ? "Organization" : "조직도"}</h3>
          <p>
            {locale === "en"
              ? "Divisions and teams of EMAX Solutions."
              : "이맥솔루션 사업부문 및 팀 구성입니다."}
          </p>
        </div>
      </div>
      <OrgChart />
    </SubPage>
  );
}
