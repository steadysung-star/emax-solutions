import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { t, useLocale } from "@/lib/i18n";
import { blocks } from "@/ssot";

export const Route = createFileRoute("/esg/environment")({
  component: Page,
  head: () => ({ meta: [{ title: "환경경영 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const title = blocks("esg.environment", "title")[0];
  const lead = blocks("esg.environment", "lead")[0];
  const items = blocks("esg.environment", "item");

  return (
    <SubPage section="esg" currentTo="/esg/environment">
      <div className="s-title doc-cnt100">
        <h3>{title ? t(locale, title.text) : ""}</h3>
        <p className="fz18">{lead ? t(locale, lead.text) : ""}</p>
      </div>
      <div className="enviroment flex">
        <div className="img">
          <img src="/images/sub/sub0501_1.jpg" alt="" />
        </div>
        <div className="cnt">
          <ol>
            {items.map((item, i) => (
              <li className="item" key={item.id}>
                <div className="num">{String(i + 1).padStart(2, "0")}</div>
                {item.children?.length ? (
                  <>
                    <strong className="fw500">{t(locale, item.text)}</strong>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.ko}>{t(locale, c)}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>{t(locale, item.text)}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SubPage>
  );
}
