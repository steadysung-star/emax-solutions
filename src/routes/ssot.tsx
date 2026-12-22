import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { t, useLocale } from "@/lib/i18n";
import {
  COMPANY,
  CONTRACTS,
  COUNTERPARTIES,
  DOCUMENTS,
  DUCKDB_HINT,
  FINANCE_YEARS,
  HISTORY_EVENTS,
  JOIN_KEYS,
  LEDGER_ACCOUNTS,
  ORG_UNITS,
  PARTIES,
  PATENT_RECORDS,
  PLANT_OUTPUT,
  POST_RECORDS,
  PRODUCTS,
  RULES,
  SCHEMA_VERSION,
  SITES,
  TABLES,
  TRADES,
  dumpCatalog,
} from "@/ssot";

export const Route = createFileRoute("/ssot")({
  component: Page,
  head: () => ({
    meta: [
      { title: "마스터 데이터 | 이맥솔루션" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const ER = `COMPANY ── SITES ── ORG_UNITS
   │         │
   │         └── PLANT_OUTPUT ── PRODUCTS
   │
   ├── PARTIES (self, affiliates)
   ├── FINANCE_YEARS
   ├── HISTORY_EVENTS  (siteIds / productIds / partyIds)
   ├── PATENTS
   └── POSTS

sockets (0 rows — not guessed)
   COUNTERPARTIES ── CONTRACTS ── DOCUMENTS
         │                │
         └──── TRADES ────┘
                    │
              LEDGER_ACCOUNTS`;

export function Page() {
  const locale = useLocale();
  const en = locale === "en";

  function download() {
    const blob = new Blob([JSON.stringify(dumpCatalog(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `emax-ssot-v${SCHEMA_VERSION}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const sockets = [
    { id: "counterparties", n: COUNTERPARTIES.length, ko: "거래처", en: "Counterparties" },
    { id: "contracts", n: CONTRACTS.length, ko: "계약", en: "Contracts" },
    { id: "trades", n: TRADES.length, ko: "매출·매입", en: "Sales / purchases" },
    { id: "documents", n: DOCUMENTS.length, ko: "계약서·첨부", en: "Documents" },
    { id: "ledgerAccounts", n: LEDGER_ACCOUNTS.length, ko: "계정과목", en: "Ledger accounts" },
  ];

  const notices = POST_RECORDS.filter((p) => p.board === "gonggo").length;
  const news = POST_RECORDS.filter((p) => p.board === "news").length;

  return (
    <div id="wrapper">
      <Header />
      <div className="ssot-desk">
        <div className="contain">
          <p className="ssot-kicker">SSOT · schema v{SCHEMA_VERSION}</p>
          <h1>{en ? "Master data" : "마스터 데이터"}</h1>
          <p className="ssot-lead">
            {en
              ? "One catalog. The website, later DuckDB, and any ERP feed join on these ids. Empty sockets stay empty until a real system fills them."
              : "홈페이지·이후 DuckDB·계약/매출 시스템은 이 아이디로 붙습니다. 확인되지 않은 거래처·계약·전표·계정은 비워 둡니다."}
          </p>
          <button type="button" className="ssot-dl" onClick={download}>
            {en ? "Download JSON" : "JSON 내려받기"}
          </button>

          <section>
            <h2>{en ? "Rules" : "규칙"}</h2>
            <ol className="ssot-rules">
              {RULES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2>{en ? "How it joins" : "붙는 자리"}</h2>
            <pre className="ssot-er">{ER}</pre>
          </section>

          <section>
            <h2>{en ? "Company" : "법인"}</h2>
            <dl className="ssot-dl-grid">
              <dt>id</dt>
              <dd>
                <code>{COMPANY.id}</code>
              </dd>
              <dt>{en ? "Legal name" : "법인명"}</dt>
              <dd>{t(locale, COMPANY.legalName)}</dd>
              <dt>{en ? "CEO" : "대표이사"}</dt>
              <dd>{t(locale, COMPANY.ceo)}</dd>
              <dt>{en ? "Founded" : "설립"}</dt>
              <dd>{COMPANY.founded}</dd>
              <dt>domain</dt>
              <dd>{COMPANY.domain}</dd>
              <dt>DART</dt>
              <dd>{COMPANY.dartQuery}</dd>
            </dl>
          </section>

          <section>
            <h2>
              {en ? "Sites" : "사업장"} <span>{SITES.length}</span>
            </h2>
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>{en ? "Name" : "이름"}</th>
                  <th>{en ? "Staff" : "인원"}</th>
                  <th>Tel</th>
                </tr>
              </thead>
              <tbody>
                {SITES.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <code>{s.id}</code>
                    </td>
                    <td>{t(locale, s.name)}</td>
                    <td>{s.staff ?? "—"}</td>
                    <td>{s.tel ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>
              {en ? "Organization" : "조직"} <span>{ORG_UNITS.length}</span>
            </h2>
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>siteId</th>
                  <th>{en ? "Unit" : "부문"}</th>
                </tr>
              </thead>
              <tbody>
                {ORG_UNITS.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <code>{u.id}</code>
                    </td>
                    <td>
                      <code>{u.siteId ?? "—"}</code>
                    </td>
                    <td>{t(locale, u.title)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>
              {en ? "Products / output" : "제품 · 생산"} <span>{PLANT_OUTPUT.length}</span>
            </h2>
            <ul className="ssot-pills">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <code>{p.id}</code> {t(locale, p.name)}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>
              {en ? "Parties" : "당사자"} <span>{PARTIES.length}</span>
            </h2>
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>kind</th>
                  <th>{en ? "Name" : "이름"}</th>
                </tr>
              </thead>
              <tbody>
                {PARTIES.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <code>{p.id}</code>
                    </td>
                    <td>{p.kind}</td>
                    <td>{t(locale, p.name)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>{en ? "Public content in the dump" : "덤프에 들어 있는 콘텐츠"}</h2>
            <ul className="ssot-pills">
              <li>
                {en ? "History" : "연혁"} <strong>{HISTORY_EVENTS.length}</strong>
              </li>
              <li>
                {en ? "Patents" : "특허"} <strong>{PATENT_RECORDS.length}</strong>
              </li>
              <li>
                {en ? "Notices" : "공고"} <strong>{notices}</strong>
              </li>
              <li>
                {en ? "News" : "공지"} <strong>{news}</strong>
              </li>
            </ul>
            <p className="ssot-note">
              {en
                ? "History lines that name a plant or affiliate already carry those ids. The JSON download includes the full rows, not just counts."
                : "연혁에서 공장·관계사를 지목한 줄은 이미 그 아이디를 갖고 있습니다. JSON에는 건수가 아니라 본문이 들어갑니다."}
            </p>
          </section>

          <section>
            <h2>{en ? "Waiting for a feed" : "연결 대기"}</h2>
            <ul className="ssot-sockets">
              {sockets.map((s) => (
                <li key={s.id}>
                  <strong>{en ? s.en : s.ko}</strong>
                  <code>{s.id}</code>
                  <em>{s.n === 0 ? (en ? "0 rows — not guessed" : "0건 — 추정하지 않음") : `${s.n}`}</em>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>{en ? "Join keys" : "조인 키"}</h2>
            <pre>
              {Object.entries(JOIN_KEYS)
                .map(([k, v]) => `${k}  ←  ${v}`)
                .join("\n")}
            </pre>
            <p className="ssot-note">
              {en
                ? `Finance years on the public site: ${FINANCE_YEARS.map((y) => y.year).join(", ")} (KRW 100 million). Tables: ${TABLES.map((t) => t.name).join(", ")}.`
                : `공개 실적 연도: ${FINANCE_YEARS.map((y) => y.year).join(", ")} (억원). 테이블: ${TABLES.map((t) => t.name).join(", ")}.`}
            </p>
          </section>

          <section>
            <h2>DuckDB</h2>
            <pre className="ssot-sql">{DUCKDB_HINT}</pre>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
