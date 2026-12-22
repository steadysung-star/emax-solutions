import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { OrgChart } from "@/components/OrgChart";
import { LocLink } from "@/components/LocLink";
import { t, useLocale } from "@/lib/i18n";
import { AFFILIATES, COMPANY, FINANCE_YEARS, SITES } from "@/ssot";

export const Route = createFileRoute("/about/overview")({
  component: Page,
  head: () => ({ meta: [{ title: "회사개요 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";
  const fmt = (n: number) => (en ? `${n.toLocaleString("en-US")} bn KRW` : `${n.toLocaleString("ko-KR")}억원`);
  const last = FINANCE_YEARS[FINANCE_YEARS.length - 1];
  const y0 = FINANCE_YEARS[0];
  const y1 = FINANCE_YEARS[1];
  const founded = new Date(`${COMPANY.founded}T00:00:00`);

  return (
    <SubPage section="about" currentTo="/about/overview" wide>
      <div className="contain">
        <div className="sub-title">
          <h3>EMAX solutions</h3>
          <p>
            {en
              ? "A renewable-energy specialist that produces and sells biodiesel and bio heavy oil, with its own R&D organization."
              : "신재생에너지인 바이오디젤, 바이오중유를 생산, 판매하며, 연구개발 조직을 보유한 친환경 신재생에너지 전문기업입니다."}
          </p>
        </div>
        <div className="tb-1 doc-cnt100">
          <table className="fz18">
            <colgroup>
              <col style={{ width: "29%" }} />
              <col style={{ width: "auto" }} />
            </colgroup>
            <thead>
              <tr>
                <th>{en ? "Company" : "회사명"}</th>
                <th>{t(locale, COMPANY.legalName)}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>{en ? "CEO" : "대표이사"}</th>
                <td>{t(locale, COMPANY.ceo)}</td>
              </tr>
              <tr>
                <th>{en ? "Founded" : "설립일"}</th>
                <td>
                  {en
                    ? founded.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
                    : `${founded.getFullYear()}년 ${founded.getMonth() + 1}월 ${founded.getDate()}일`}
                </td>
              </tr>
              <tr>
                <th>{en ? "Sites" : "사업장"}</th>
                <td>{SITES.map((s) => t(locale, s.name)).join(en ? ", " : ", ")}</td>
              </tr>
              <tr>
                <th>{en ? "Business" : "주요사업"}</th>
                <td>
                  {en
                    ? "Biodiesel, bio heavy oil, Vietnam (EP / recycled / general resin), R&D"
                    : "바이오디젤, 바이오중유, 베트남 사업, R&D"}
                </td>
              </tr>
              <tr>
                <th>{en ? "Affiliate" : "관계사"}</th>
                <td>
                  {t(locale, AFFILIATES.chemical.name)}
                  {AFFILIATES.chemical.note ? ` — ${t(locale, AFFILIATES.chemical.note)}` : ""}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="s-tit doc-cnt50" style={{ marginTop: 50 }}>
          {en ? "Financial snapshot" : "재무구조"}
        </div>
        <p className="fz18" style={{ textAlign: "center", marginBottom: 18, color: "#666" }}>
          {en ? `${last.year} · unit: KRW 100 million (억 원)` : `${last.year}년 · 단위 : 억 원`}
        </p>
        <div className="fin-grid">
          <div className="fin-card">
            <em>{en ? "Sales" : "매출액"}</em>
            <strong>{fmt(last.sales)}</strong>
            <span>
              {y0.year} {fmt(y0.sales)} · {y1.year} {fmt(y1.sales)}
            </span>
          </div>
          <div className={`fin-card${last.operating < 0 ? " neg" : ""}`}>
            <em>{en ? "Operating profit" : "영업이익"}</em>
            <strong>{fmt(last.operating)}</strong>
            <span>
              {y0.year} {fmt(y0.operating)} · {y1.year} {fmt(y1.operating)}
            </span>
          </div>
          <div className="fin-card">
            <em>{en ? "Total assets" : "자산총계"}</em>
            <strong>{fmt(last.assets)}</strong>
            <span>
              {en ? "Liabilities" : "부채"} {fmt(last.liabilities)} · {en ? "Equity" : "자본"} {fmt(last.equity)}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-c1">
        <div className="contain">
          <div className="s-tit doc-cnt50">{en ? "Organization" : "조직도"}</div>
          <OrgChart />
          <p style={{ textAlign: "center", paddingBottom: 40 }}>
            <LocLink to="/about/organization" className="moreview">
              {en ? "See full organization →" : "조직도 자세히 보기 →"}
            </LocLink>
            <span style={{ margin: "0 12px", color: "#ccc" }}>|</span>
            <LocLink to="/ssot" className="moreview">
              {en ? "Master data →" : "마스터 데이터 →"}
            </LocLink>
          </p>
        </div>
      </div>
    </SubPage>
  );
}
