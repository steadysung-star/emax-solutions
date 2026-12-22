import { createFileRoute } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { t, useLocale } from "@/lib/i18n";
import { blocks } from "@/ssot";

const NUM = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱"];

export const Route = createFileRoute("/esg/ethics")({
  component: Page,
  head: () => ({ meta: [{ title: "윤리경영 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const titles = blocks("esg.ethics", "title");
  const leads = blocks("esg.ethics", "lead");
  const items = blocks("esg.ethics", "item");
  const eth = items.filter((b) => b.id.startsWith("eth-"));
  const hr = items.filter((b) => b.id.startsWith("hr-"));

  return (
    <SubPage section="esg" currentTo="/esg/ethics">
      <div className="s-title doc-cnt50">
        <h3>{titles[0] ? t(locale, titles[0].text) : ""}</h3>
        <p className="fz18">{leads[0] ? t(locale, leads[0].text) : ""}</p>
      </div>
      <div className="enviroment doc-cnt100">
        <div className="img">
          <img src="/images/sub/sub0503_1.jpg" alt="" />
        </div>
        <div className="cnt">
          <ol>
            {eth.map((item, i) => (
              <li className="item" key={item.id}>
                <div className="num">{locale === "en" ? String(i + 1) : NUM[i]}</div>
                <p>{t(locale, item.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="s-title doc-cnt50">
        <h3>{titles[1] ? t(locale, titles[1].text) : ""}</h3>
        <p className="fz18">{leads[1] ? t(locale, leads[1].text) : ""}</p>
      </div>
      <div className="enviroment">
        <div className="img">
          <img src="/images/sub/sub0503_2.jpg" alt="" />
        </div>
        <div className="cnt">
          <ol>
            {hr.map((item, i) => (
              <li className="item" key={item.id}>
                <div className="num color-2">{locale === "en" ? String(i + 1) : NUM[i]}</div>
                <p>{t(locale, item.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SubPage>
  );
}
