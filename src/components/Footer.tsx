import { t, useLocale, type Locale } from "@/lib/i18n";
import { LocLink } from "@/components/LocLink";
import { AFFILIATES, COMPANY, SEOUL, SITES, type Site } from "@/ssot";

function footerName(site: Site, locale: Locale) {
  if (site.id === "site-suncheon") return locale === "en" ? "HQ / Suncheon Plant" : "본사/순천공장";
  if (site.id === "site-daejeon") return locale === "en" ? "Daejeon R&D" : "대전연구소";
  return t(locale, site.name);
}

export function Footer() {
  const locale = useLocale();
  const lines = SITES.filter((s) => s.kind !== "overseas");

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div id="footer">
      <button type="button" className="go-top" onClick={toTop} aria-label={locale === "en" ? "Back to top" : "맨 위로"}>
        <img src="/images/common/gotop.png" alt="" />
      </button>
      <div className="contain">
        <LocLink to="/about/locations" className="loca">
          {locale === "en" ? "Directions" : "사업장 오시는 길"}
        </LocLink>
        <div className="foot-logo">
          <img src="/images/common/foot_logo.png" alt="EMAX solutions" />
        </div>
        <div className="foot-aff">
          <span>{locale === "en" ? "Affiliate" : "관계사"}</span>
          <a href={AFFILIATES.chemical.href} target="_blank" rel="noreferrer">
            {t(locale, AFFILIATES.chemical.name)}
          </a>
          <a href={AFFILIATES.maxsaver.href} target="_blank" rel="noreferrer">
            {t(locale, AFFILIATES.maxsaver.name)}
          </a>
        </div>
        <address>
          <span>TEL : {SEOUL.tel}</span>
          <br />
          {lines.map((s, i) => (
            <span key={s.id}>
              {i === lines.length - 1 ? <br /> : null}
              <span className={i < lines.length - 1 ? `bar bar${i + 1}` : undefined}>
                {footerName(s, locale)} : {t(locale, s.address)}
              </span>
            </span>
          ))}
        </address>
        <p className="copy">
          Copyright {new Date().getFullYear()} {COMPANY.tradeName.en}. All rights reserved.
        </p>
      </div>
    </div>
  );
}
