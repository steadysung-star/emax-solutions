import { ORG_UNITS } from "@/ssot";
import { t, useLocale } from "@/lib/i18n";
import { AFFILIATES } from "@/lib/i18n";

export function OrgChart() {
  const locale = useLocale();

  return (
    <div className="org-chart">
      <div className="org-ceo-node">
        <strong>{locale === "en" ? "CEO" : "대표이사"}</strong>
      </div>

      <div className="org-spine short" aria-hidden />

      <ul className="org-units">
        {ORG_UNITS.map((u) => (
          <li key={u.title.ko}>
            <div className="org-head">
              <strong>{t(locale, u.title)}</strong>
            </div>
            {u.teams.length > 0 ? (
              <ul className="org-teams">
                {u.teams.map((tm) => (
                  <li key={tm.name.ko}>{t(locale, tm.name)}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="org-aff">
        <p className="org-kicker">{locale === "en" ? "Affiliate" : "관계사"}</p>
        <a href={AFFILIATES.chemical.href} target="_blank" rel="noreferrer" className="org-aff-card">
          <img src={AFFILIATES.chemical.logo} alt="" />
          <div>
            <strong>{t(locale, AFFILIATES.chemical.name)}</strong>
            <p>{AFFILIATES.chemical.note ? t(locale, AFFILIATES.chemical.note) : null}</p>
          </div>
          <span className="org-go">{locale === "en" ? "Visit site" : "사이트 바로가기"}</span>
        </a>
      </div>
    </div>
  );
}
