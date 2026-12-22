import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { Accordion } from "@/components/Accordion";
import { BIO_OIL_OUTPUT } from "@/ssot";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/business/bio-heavy-oil")({
  component: Page,
  head: () => ({ meta: [{ title: "바이오중유 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";
  const max = Math.max(...BIO_OIL_OUTPUT.jeongeup);

  return (
    <SubPage section="business" currentTo="/business/bio-heavy-oil">
      <Accordion
        items={[
          {
            title: en ? "Overview" : "개요",
            children: (
              <div className="content-1">
                {en
                  ? "Bio heavy oil is a petroleum-substitute renewable energy made by converting biodiesel by-products and vegetable-oil residues to fuel-quality specifications through thermochemical processing."
                  : "바이오중유는 바이오디젤 부산물 및 식물성 유지 부산물 등을 열화학적 방법을 통해 연료로 사용할 수 있도록 품질기준에 맞게 변환한 석유대체 재생에너지입니다."}
              </div>
            ),
          },
          {
            title: en ? "Why bio heavy oil" : "바이오중유의 특징",
            children: (
              <ul className="char">
                <li className="check">
                  <strong className="fz20 tt">{en ? "Environment" : "환경개선"}</strong>
                  <p>
                    {en
                      ? "A cleaner fuel that cuts hazardous emissions and improves air quality."
                      : "환경유해물질 배출을 감소시켜 대기질을 개선시키는 친환경 연료"}
                  </p>
                </li>
                <li className="check">
                  <strong className="fz20 tt">{en ? "Economics" : "비용절감"}</strong>
                  <p>
                    {en
                      ? "An economical renewable source that can use existing power-generation equipment."
                      : "기존 설비 활용을 통해 비용절감할 수 있는 경제적인 신재생 에너지원"}
                  </p>
                </li>
                <li className="check">
                  <strong className="fz20 tt">{en ? "RPS" : "정책수용"}</strong>
                  <p>
                    {en
                      ? "Eligible under Korea’s Renewable Portfolio Standard (RPS)."
                      : "「신에너지 및 재생에너지 개발·이용·보급 촉진」에 근거한 신재생에너지공급의무화제도 수용"}
                  </p>
                </li>
              </ul>
            ),
          },
          {
            title: en ? "Production (Jeongeup)" : "생산추이 (정읍)",
            children: (
              <>
                <p className="fz18" style={{ marginBottom: 12 }}>
                  {en ? "2025 output — 30,000 kL" : "2025년 생산량 30,000kL"}
                </p>
                <div className="year-bars">
                  {BIO_OIL_OUTPUT.years.map((y, i) => {
                    const v = BIO_OIL_OUTPUT.jeongeup[i];
                    return (
                      <div className="row" key={y}>
                        <span>{y}</span>
                        <div className="track">
                          <div className="fill" style={{ width: `${(v / max) * 100}%` }} />
                        </div>
                        <b>{v.toLocaleString()} kL</b>
                      </div>
                    );
                  })}
                </div>
              </>
            ),
          },
        ]}
      />
    </SubPage>
  );
}
