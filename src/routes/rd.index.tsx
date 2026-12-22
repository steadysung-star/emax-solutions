import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/rd/")({
  component: Page,
  head: () => ({ meta: [{ title: "연구소 소개 | 이맥솔루션" }] }),
});

const EQUIP = [
  "Gas Chromatography",
  "TAN, TBN titrator",
  "50L scale reactor",
  "Kinematic viscometer",
  "Thin Film Evaporator",
  "Gel Permeation Chromatography",
  "Moisture analyzer",
  "LV, RV viscometer",
  "pH meter",
  "Centrifuge",
  "ICP-OES",
  "Flash point tester",
  "Total sulfur analyzer",
  "Rancimat",
  "Color meter",
];

export function Page() {
  const locale = useLocale();
  const en = locale === "en";

  const FIELDS = [
    {
      icon: "/images/sub/rnd_i1.png",
      title: { ko: "바이오디젤", en: "Biodiesel" },
      items: en
        ? ["Resource-circulation technology", "Waste-resource utilization", "Cleaner transport fuel"]
        : ["자원순환기술", "폐자원 활용", "친환경 연료"],
    },
    {
      icon: "/images/sub/rnd_i2.png",
      title: { ko: "바이오중유", en: "Bio heavy oil" },
      items: en
        ? ["Pretreatment technology", "By-product recycling", "Cleaner fuel"]
        : ["전처리 기술", "부산물 재활용", "친환경 연료"],
    },
    {
      icon: "/images/sub/rnd_i3.png",
      title: { ko: "전처리·고부가화", en: "Pretreatment" },
      items: en
        ? ["Low-grade oil pretreatment (demo)", "Co-processing feedstock", "Higher-value by-products"]
        : ["저급유지 전처리 실증", "Co-processing 원료", "부산물 고부가화"],
    },
  ];

  return (
    <SubPage section="rd" currentTo="/rd" wide>
      <div className="rnd-1">
        <div className="contain">
          <div className="img">
            <img src="/images/sub/rnd.jpg" alt="" />
          </div>
          <div className="cnt">
            <strong>R&D CENTER</strong>
            <p>
              {en
                ? "Through continuous R&D and core-technology development we strengthen existing businesses and secure next-generation products — aiming to be the leading laboratory in environmental conservation and energy saving."
                : "끊임없는 연구개발과 핵심기술 확보를 통하여 기존 사업의 경쟁력 강화와 차세대 신제품 기술 확보를 실현함으로써 환경보존 및 에너지 절약 분야에서 최고의 연구소가 되기 위해 노력하고 있습니다."}
            </p>
          </div>
        </div>
      </div>
      <div className="rnd-3">
        <div className="contain">
          <div className="s-tit doc-cnt50">{en ? "Research fields" : "연구 분야"}</div>
          <ol>
            {FIELDS.map((f) => (
              <li className="item" key={f.title.ko}>
                <div className="box">
                  <div className="ico">
                    <img src={f.icon} alt="" />
                  </div>
                  <strong className="fz20">{en ? f.title.en : f.title.ko}</strong>
                  <ul>
                    {f.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="contain" style={{ padding: "0 30px 80px" }}>
        <div className="s-tit doc-cnt50">{en ? "Equipment" : "장비 LIST"}</div>
        <ul className="equip-list">
          {EQUIP.map((e) => (
            <li key={e}>√ {e}</li>
          ))}
        </ul>
      </div>
    </SubPage>
  );
}
