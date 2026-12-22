import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { t, useLocale } from "@/lib/i18n";
import { blocks } from "@/ssot";

export const Route = createFileRoute("/esg/safety")({
  component: Page,
  head: () => ({ meta: [{ title: "안전경영 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const title = blocks("esg.safety", "title")[0];
  const file = blocks("esg.safety", "file")[0];

  return (
    <SubPage section="esg" currentTo="/esg/safety">
      <div className="space-center doc-cnt100">
        <div className="s-title doc-cnt50">
          <h3>{title ? t(locale, title.text) : ""}</h3>
        </div>
        <div className="img">
          <img src="/images/sub/sub0502_1.png" alt={title ? t(locale, title.text) : ""} />
        </div>
      </div>
      <div className="rule-pdf">
        <p className="fz18 fw600">{file ? t(locale, file.text) : ""}</p>
        <a href="/download/안전보건관리규정.pdf" download>
          {locale === "en" ? "Download PDF" : "다운로드 PDF"} <img src="/images/sub/pdf_down.png" alt="" />
        </a>
      </div>
    </SubPage>
  );
}
