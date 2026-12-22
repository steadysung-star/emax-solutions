import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { t, useLocale } from "@/lib/i18n";
import { COMPANY, blocks } from "@/ssot";

export const Route = createFileRoute("/about/ceo")({
  component: Page,
  head: () => ({ meta: [{ title: "CEO인사말 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const copy = blocks("about.ceo");
  const left = copy.find((b) => b.id === "ceo-left");
  const paras = copy.filter((b) => b.id.startsWith("ceo-p"));

  return (
    <SubPage section="about" currentTo="/about/ceo">
      <div className="greeting">
        <div className="col-l">
          <div className="wel color-1">WELCOME!</div>
          <strong>{locale === "en" ? "EMAX Solutions" : "이맥솔루션 (EMAX solutions)은 "}</strong>
          <p>{left ? t(locale, left.text) : null}</p>
          <div className="img">
            <img src="/images/sub/greeting.jpg" alt="" />
          </div>
        </div>
        <div className="col-r">
          {paras.map((b) => (
            <p key={b.id}>{t(locale, b.text)}</p>
          ))}
          <p className="last">
            <span>{locale === "en" ? "CEO, EMAX Solutions" : "(주)이맥솔루션 대표이사"}</span>
            <img src="/images/sub/ceo.png" alt={t(locale, COMPANY.ceo)} />
          </p>
        </div>
      </div>
    </SubPage>
  );
}
