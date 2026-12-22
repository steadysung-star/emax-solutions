import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { Accordion } from "@/components/Accordion";
import { BD_OUTPUT } from "@/ssot";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/business/biodiesel")({
  component: Page,
  head: () => ({ meta: [{ title: "바이오디젤 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";
  const max = Math.max(...BD_OUTPUT.jeongeup, ...BD_OUTPUT.suncheon);

  const steps = en
    ? [
        ["01", "Feedstock", "Collected used cooking oil and recovered oils are purchased and stored."],
        ["02", "Pretreatment / drying", "Impurities and water are removed before reaction."],
        ["03", "Reaction", "Recovered oil is transesterified with methanol and an alkali catalyst (SM)."],
        ["04", "Separation", "Glycerin is separated from biodiesel. Wastewater is treated."],
        ["05", "Vacuum distillation", "1st/2nd vacuum distillation splits methanol and unreacted matter."],
        ["06", "Washing / drying", "Wash water removes impurities; residual moisture is dried off."],
        ["07", "MD filtering", "Final filtration before biodiesel shipment."],
        ["08", "Glycerin refining", "By-product glycerin is purified at Jeongeup (started Aug 2023)."],
      ]
    : [
        ["01", "원료 입고", "폐식용유 수거, 회수유 구매·저장"],
        ["02", "전처리 / 탈수", "불순물 제거 후 탈수"],
        ["03", "반응", "회수유 + 메탄올 + 알칼리촉매(SM) 배합"],
        ["04", "분리", "글리세린과 바이오디젤 분리, 폐수처리"],
        ["05", "감압증류", "1·2차 감압증류로 메탄올 및 미반응물 분리"],
        ["06", "수세 / 탈수", "수세수 투입 후 수분 제거"],
        ["07", "MD 필터링", "필터링 후 바이오디젤 출고"],
        ["08", "글리세린 정제", "부산물 글리세린 정제공정 (정읍, 2023.08 가동)"],
      ];

  return (
    <SubPage section="business" currentTo="/business/biodiesel">
      <Accordion
        items={[
          {
            title: en ? "Overview" : "개요",
            children: (
              <div className="content-1">
                {en
                  ? "Biodiesel is fatty-acid methyl ester (FAME) of 96.5% or higher purity, made by reacting animal and vegetable oils with alcohol."
                  : "바이오디젤은 동·식물성 유지 등을 알코올에 반응시켜 만든 순도 96.5% 이상의 지방산 메틸 에스테르(FAME: Fatty Acid Methyl Ester)입니다."}
              </div>
            ),
          },
          {
            title: en ? "Why biodiesel" : "바이오디젤 사용효과",
            children: (
              <ul className="char">
                <li className="check">
                  <strong className="fz20 tt">{en ? "Policy" : "선택 아닌 필수"}</strong>
                  <p>
                    {en
                      ? "Climate response, oil-security, and Korea’s RFS blending mandate — 4.0% as of 2025, scheduled to rise to 8% by 2030."
                      : "지구온난화 대응, 석유위기 대응, RFS(의무혼합비율) 4.0%(2025년) → 2030년까지 8%로 상향 예정."}
                  </p>
                </li>
                <li className="check">
                  <strong className="fz20 tt">{en ? "Impact" : "사용효과"}</strong>
                  <p>
                    {en
                      ? "Uses waste resources such as used cooking oil; cuts air toxics and carcinogens; more complete combustion and lower CO₂."
                      : "폐식용유 등 폐자원 활용, 대기독성물질·발암물질 감소, 연료 완전 연소, CO₂ 배출 최소화."}
                  </p>
                </li>
              </ul>
            ),
          },
          {
            title: en ? "Process" : "제조공정",
            children: (
              <ol className="process">
                {steps.map(([n, title, body]) => (
                  <li key={n}>
                    <span className="n">{n}</span>
                    <strong>{title}</strong>
                    <p>{body}</p>
                  </li>
                ))}
              </ol>
            ),
          },
          {
            title: en ? "Production" : "생산량 추이",
            children: (
              <>
                <p className="fz18" style={{ marginBottom: 12 }}>
                  {en
                    ? "2025 output — Suncheon 30,536 kL · Jeongeup 26,062 kL"
                    : "2025년 생산량 — 순천 30,536kL · 정읍 26,062kL"}
                </p>
                {(["suncheon", "jeongeup"] as const).map((site) => (
                  <div key={site} style={{ marginBottom: 18 }}>
                    <strong>{site === "suncheon" ? (en ? "Suncheon" : "순천") : en ? "Jeongeup" : "정읍"}</strong>
                    <div className="year-bars">
                      {BD_OUTPUT.years.map((y, i) => {
                        const v = BD_OUTPUT[site][i];
                        return (
                          <div className="row" key={y}>
                            <span>{y}</span>
                            <div className="track">
                              <div
                                className={site === "suncheon" ? "fill" : "fill alt"}
                                style={{ width: `${(v / max) * 100}%` }}
                              />
                            </div>
                            <b>{v.toLocaleString()} kL</b>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            ),
          },
        ]}
      />
    </SubPage>
  );
}
