import { AFFILIATES, t, useLocale } from "@/lib/i18n";

export function MovedToAffiliate({ product }: { product?: "maxsaver" | "chemical" }) {
  const locale = useLocale();
  const isMax = product === "maxsaver";

  return (
    <div className="moved-aff">
      <p className="moved-kicker">{locale === "en" ? "Affiliate" : "관계사"}</p>
      <h3>
        {isMax
          ? locale === "en"
            ? "MAXSAVER is a brand of EMAC Chemical"
            : "MAXSAVER는 (주)이맥케미칼의 브랜드입니다"
          : locale === "en"
            ? "This business is operated by EMAC Chemical"
            : "이 사업은 (주)이맥케미칼에서 운영합니다"}
      </h3>
      <p>
        {locale === "en"
          ? "Biochemicals, petroleum-product additives, MAXSAVER vehicle additives and chemical trading are handled by our affiliate."
          : "바이오케미칼, 석유제품 첨가제, 차량용 첨가제(MAXSAVER), 케미칼 트레이딩은 관계사에서 운영합니다."}
      </p>
      <div className="moved-actions">
        <a href={AFFILIATES.chemical.href} target="_blank" rel="noreferrer" className="moved-btn">
          <img src={AFFILIATES.chemical.logo} alt="" />
          <span>{t(locale, AFFILIATES.chemical.name)}</span>
        </a>
        <a href={AFFILIATES.maxsaver.href} target="_blank" rel="noreferrer" className="moved-btn ghost">
          <img src={AFFILIATES.maxsaver.logo} alt="" />
          <span>{locale === "en" ? "MAXSAVER shop" : "맥세이버 공식몰"}</span>
        </a>
      </div>
    </div>
  );
}
