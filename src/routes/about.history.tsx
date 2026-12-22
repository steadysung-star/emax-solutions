import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { HISTORY } from "@/ssot";
import { t, useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/about/history")({
  component: Page,
  head: () => ({ meta: [{ title: "회사연혁 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  return (
    <SubPage section="about" currentTo="/about/history">
      <div className="history">
        {HISTORY.map((g) => (
          <div className="group" key={g.year}>
            <h4>{g.year}</h4>
            <ul>
              {g.items.map((it) => (
                <li key={it.text.ko}>
                  <span className="month">{t(locale, it.month)}</span>
                  {t(locale, it.text)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SubPage>
  );
}
