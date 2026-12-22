import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { Accordion } from "@/components/Accordion";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/business/vietnam")({
  component: Page,
  head: () => ({ meta: [{ title: "베트남 사업 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";

  const ITEMS = [
    { title: { ko: "친환경", en: "Eco plastics" }, items: ["PET", "Recycled PP", "PA6"] },
    { title: { ko: "용제", en: "Solvents" }, items: ["Toluene", "Acetic acid"] },
    { title: { ko: "플라스틱 컴파운드", en: "Compounds" }, items: ["PC+GE", "PP+GF", "PC+ABS"] },
    { title: { ko: "합성수지", en: "Resins" }, items: ["PP", "HDPE", "ABS", "LLDPE", "LDPE"] },
  ];

  const history = en
    ? [
        "Oct 2018 — incorporation filed (chemical import/export and wholesale)",
        "Oct 2019 — foreign investment license (IRC)",
        "Nov 2019 — hazardous-goods permit (NaOH); sales started Jan 2020",
        "Apr 2020 — exclusive EP distributor for Samyang Vietnam (appliances)",
        "2020–2022 — hazardous-goods permits expanded to 21 items (sulfuric acid, toluene, etc.)",
      ]
    : [
        "2018.10 법인설립 신청 (화학제품 수출입/도매)",
        "2019.10 외국인 투자허가 (IRC)",
        "2019.11 위험물 수입/유통 허가 (NaOH), 2020.1 판매 개시",
        "2020.04 EP – 삼양베트남 총판 (가전)",
        "2020–2022 위험물 수입·유통 허가 총 21개 품목으로 확대 (황산, 톨루엔 등)",
      ];

  return (
    <SubPage section="business" currentTo="/business/vietnam">
      <Accordion
        items={[
          {
            title: en ? "Overview" : "개요",
            children: (
              <div className="content-1">
                {en
                  ? "We source chemical products for Korean manufacturers in Vietnam and Indonesia and supply them to local customers."
                  : "베트남·인도네시아에 진출한 한국 기업들의 Needs에 따른 각종 화학 제품을 Sourcing하여 현지 고객에게 공급하는 사업입니다."}
              </div>
            ),
          },
          {
            title: en ? "Lines of business" : "사업 영역",
            children: (
              <div className="vn-blocks">
                <article>
                  <h4>{en ? "Chemicals" : "Chemical류"}</h4>
                  <p>
                    {en
                      ? "Inorganic chemicals from Hanwha, Lotte BP and others for Korean dyeing and fabric plants in Vietnam. NaOH, acetic acid, hydrogen peroxide, sulfuric acid, and more."
                      : "폐수처리 시설 및 원단·직물공장 등에 필요한 Chemical류를 구매하여 수요처에 공급합니다. (한화 NaOH, 롯데 BP 초산 등)"}
                  </p>
                </article>
                <article>
                  <h4>{en ? "Recycled plastics" : "재생 플라스틱류"}</h4>
                  <p>
                    {en
                      ? "Aligned with large-company ESG programs, we source recycled plastics from marine waste (including discarded fishing nets) and other plastic scrap."
                      : "대기업의 ESG 경영에 발맞춰 해양 폐기물(폐어망 등) 및 플라스틱 폐기물을 재활용한 업체를 발굴·소싱·구매하여 수요처에 공급합니다."}
                  </p>
                </article>
                <article>
                  <h4>Engineering Plastic (EP)</h4>
                  <p>
                    {en
                      ? "Samyang EP grades for monitors and TVs, supplied to Vietnam domestic customers and to large-company vendors in Indonesia."
                      : "모니터, TV용으로 특수 개발된 플라스틱(EP) 중 삼양사 제품을 구매하여 베트남 내수 및 인도네시아 대기업 벤더사에 공급합니다."}
                  </p>
                </article>
                <article>
                  <h4>{en ? "PE grades" : "PE류"}</h4>
                  <p>
                    {en
                      ? "LLDPE, LDPE and HDPE from SABIC, SCG and ExxonMobil for packaging film and polybags."
                      : "포장용 필름, 폴리백에 사용되는 PE류를 SABIC, SCG, ExxonMobil 등 글로벌 석유화학기업으로부터 구매하여 수요처에 공급합니다."}
                  </p>
                </article>
              </div>
            ),
          },
          {
            title: en ? "Key products" : "주요 품목",
            children: (
              <ul className="major-item">
                {ITEMS.map((box) => (
                  <li className="thing" key={box.title.ko}>
                    <div className="box">
                      <div className="title fz22">{en ? box.title.en : box.title.ko}</div>
                      <ul className="dots">
                        {box.items.map((x) => (
                          <li key={x}>· {x}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            title: en ? "Local capability" : "현지 역량",
            children: (
              <>
                <p className="content-1" style={{ marginBottom: 16 }}>
                  {en
                    ? "Four warehouses in Vietnam — dedicated hazardous-goods storage, bulk tanks, and resin/plastic warehouses — with pre-declared import clearance so we can respond to customer demand immediately. We also operate emulsion-wax manufacturing in Binh Duong."
                    : "유독물 전용창고, BULK 저장탱크, RESIN/PLASTIC 전용창고 등 총 4곳의 창고를 보유하고, 사전 신고를 통한 수입통관으로 고객 수요에 즉각 대응합니다. 빈증 왁스 에멀전 생산도 운영합니다."}
                </p>
                <ul className="char">
                  {history.map((h) => (
                    <li className="check" key={h}>
                      <p>{h}</p>
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
        ]}
      />
    </SubPage>
  );
}
