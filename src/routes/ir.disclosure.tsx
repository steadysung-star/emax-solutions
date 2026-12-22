import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { useLocale } from "@/lib/i18n";
import { COMPANY } from "@/ssot";

const dartQ = encodeURIComponent(COMPANY.dartQuery);
const DART_SRC = `https://dart.fss.or.kr/html/search/SearchCompanyIR3_M.html?textCrpNM=${dartQ}`;
const DART_OPEN = `https://dart.fss.or.kr/html/search/SearchCompanyIR3_M.html?textCrpNM=${COMPANY.dartQuery}`;

export const Route = createFileRoute("/ir/disclosure")({
  component: Page,
  head: () => ({ meta: [{ title: "공시정보 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";

  return (
    <SubPage section="ir" currentTo="/ir/disclosure">
      <div className="sub-title">
        <h3>{en ? "Disclosures" : "공시정보"}</h3>
        <p>
          {en
            ? "Filings with the Financial Supervisory Service electronic disclosure system (DART)."
            : "금융감독원 전자공시시스템(DART)에 제출된 이맥솔루션 공시입니다."}
        </p>
      </div>
      <div className="dart-wrap">
        <iframe
          title={en ? "EMAX Solutions disclosures" : "이맥솔루션 공시정보"}
          src={DART_SRC}
          width={750}
          height={780}
          scrolling="yes"
          frameBorder={0}
        />
        <p className="dart-fallback">
          {en ? "If the list does not load, " : "공시가 보이지 않으면 "}
          <a href={DART_OPEN} target="_blank" rel="noreferrer">
            {en ? "open it on DART" : "DART에서 바로 보기"}
          </a>
        </p>
      </div>
    </SubPage>
  );
}
