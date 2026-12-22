import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { AFFILIATES, t, useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/about/affiliate")({
  component: Page,
  head: () => ({ meta: [{ title: "관계사 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";

  return (
    <SubPage section="about" currentTo="/about/affiliate">
      <div className="sub-title">
        <h3>{en ? "Affiliate" : "관계사"}</h3>
        <p>
          {en
            ? "EMAC Chemical and the MAXSAVER brand."
            : "이맥케미칼과 MAXSAVER를 소개합니다."}
        </p>
      </div>
      <div className="vn-blocks">
        <article>
          <a href={AFFILIATES.chemical.href} target="_blank" rel="noreferrer">
            <img src={AFFILIATES.chemical.logo} alt="" style={{ height: 36, marginBottom: 12 }} />
          </a>
          <h4>{t(locale, AFFILIATES.chemical.name)}</h4>
          <p>
            {en
              ? "Develops, manufactures and sells fuel additives and biochemicals. Headquartered at the former Daejeon plant."
              : "연료첨가제를 연구개발·생산·판매하는 친환경 에너지 전문기업. 구 대전지점(대전 유성구)에 본사를 두고 있습니다."}
          </p>
          <ul>
            <li>{en ? "Biochemicals" : "바이오케미칼"}</li>
            <li>{en ? "Petroleum-product additives" : "석유제품 첨가제"}</li>
            <li>{en ? "Vehicle additives (MAXSAVER)" : "차량용 첨가제 (MAXSAVER)"}</li>
            <li>{en ? "Chemical trading" : "케미칼 트레이딩"}</li>
          </ul>
          <p style={{ marginTop: 14 }}>
            <a href={AFFILIATES.chemical.href} target="_blank" rel="noreferrer" style={{ color: "#ee7300", fontWeight: 700 }}>
              emacchemical.com →
            </a>
          </p>
        </article>
        <article>
          <a href={AFFILIATES.maxsaver.href} target="_blank" rel="noreferrer">
            <img src={AFFILIATES.maxsaver.logo} alt="MAXSAVER" style={{ height: 22, marginBottom: 16 }} />
          </a>
          <h4>MAXSAVER</h4>
          <p>
            {en
              ? "EMAC Chemical’s premium concentrated vehicle-additive brand. Shop and product information live on the official mall."
              : "이맥케미칼의 고농축 프리미엄 차량용 첨가제 브랜드입니다. 제품 정보와 구매는 공식몰에서 안내합니다."}
          </p>
          <p style={{ marginTop: 14 }}>
            <a href={AFFILIATES.maxsaver.href} target="_blank" rel="noreferrer" style={{ color: "#ee7300", fontWeight: 700 }}>
              maxsaver.co.kr →
            </a>
          </p>
        </article>
      </div>
    </SubPage>
  );
}
