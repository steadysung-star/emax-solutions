import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LocLink } from "@/components/LocLink";
import { SECTION_META, navById } from "@/data/nav";
import { t, useLocale } from "@/lib/i18n";

type Props = {
  section: keyof typeof SECTION_META;
  currentTo: string;
  wide?: boolean;
  children: React.ReactNode;
};

export function SubPage({ section, currentTo, wide, children }: Props) {
  const locale = useLocale();
  const meta = SECTION_META[section];
  const nav = navById(section);
  const current = nav.children.find((c) => c.to === currentTo);
  const currentLabel = current ? t(locale, current.label) : t(locale, meta.title);

  useEffect(() => {
    document.documentElement.classList.add("loaded");
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      document.querySelector("#lnb li.active")?.scrollIntoView({ inline: "nearest", block: "nearest" });
    });
  }, [currentTo]);

  return (
    <div id="wrapper">
      <Header />
      <div className="sub-visual">
        <div className={`bg ${meta.bg}`} />
        <div className="inner">
          <div className="contain">
            <p>{t(locale, meta.visual)}</p>
            <div className="path-wrap">
              <div className="part">
                <span className="page-name">{currentLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="lnb" className="lnb">
        <div className="contain">
          <ul>
            {nav.children.map((c) => (
              <li key={c.to} className={c.to === currentTo ? "active" : undefined}>
                {c.external ? (
                  <a href={c.to} target="_blank" rel="noreferrer">
                    {t(locale, c.label)}
                  </a>
                ) : (
                  <LocLink to={c.to}>{t(locale, c.label)}</LocLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div id="container">
        <div id="contArea" className={wide ? "wide" : undefined}>
          <div className="real-cont" style={wide ? { paddingBottom: 0 } : undefined}>
            {children}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
