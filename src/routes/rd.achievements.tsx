import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { LocLink } from "@/components/LocLink";
import { ACHIEVEMENTS } from "@/ssot";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/rd/achievements")({
  component: Page,
  head: () => ({ meta: [{ title: "주요성과 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const en = locale === "en";
  return (
    <SubPage section="rd" currentTo="/rd/patents">
      <div className="tabmenu doc-cnt100">
        <ul>
          <li>
            <LocLink to="/rd/patents">{en ? "Patents / IP" : "특허 / 지식재산권"}</LocLink>
          </li>
          <li className="active">
            <LocLink to="/rd/achievements">{en ? "Key results" : "주요성과"}</LocLink>
          </li>
        </ul>
      </div>
      <div className="performance">
        {ACHIEVEMENTS.map((g, i) => (
          <div className="group" key={g.year}>
            <div className={i === 0 ? "col-l fz22" : "col-l fz20"}>
              <strong>{g.year}</strong>
            </div>
            <div className="col-r">
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SubPage>
  );
}
