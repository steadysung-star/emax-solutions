import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { NAV } from "@/data/nav";
import { t, useBarePath, useLocale, withLocale, type Locale } from "@/lib/i18n";
import { LocLink } from "@/components/LocLink";

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
    </svg>
  );
}

function LangSwitch({ locale, bare }: { locale: Locale; bare: string }) {
  return (
    <div className="lang-switch">
      <span className="lang-globe">
        <GlobeIcon />
      </span>
      <Link to={withLocale(bare, "ko") as never} resetScroll className={locale === "ko" ? "on" : undefined}>
        한국어
      </Link>
      <span className="lang-div" aria-hidden />
      <Link to={withLocale(bare, "en") as never} resetScroll className={locale === "en" ? "on" : undefined}>
        English
      </Link>
    </div>
  );
}

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = useLocale();
  const bare = useBarePath();
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-opened", open);
    return () => document.documentElement.classList.remove("menu-opened");
  }, [open]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <div id="header">
        <div className="contain head-main">
          <div className="sitelogo">
            <LocLink to="/">
              <img src="/images/common/logo.png" alt={locale === "en" ? "EMAX Solutions" : "이맥솔루션"} />
            </LocLink>
          </div>
          <button
            type="button"
            className="btn-m-menu"
            aria-label={locale === "en" ? "Menu" : "메뉴"}
            onClick={() => setOpen((v) => !v)}
          >
            <span>menu</span>
          </button>
          <div id="gnb" className="gnb">
            <h2 className="blind">{locale === "en" ? "Main menu" : "주메뉴"}</h2>
            <ul>
              {NAV.map((item) => (
                <li key={item.id}>
                  <LocLink to={item.to}>{t(locale, item.label)}</LocLink>
                  <div className="submenu">
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <LocLink to={c.to}>{t(locale, c.label)}</LocLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <LangSwitch locale={locale} bare={bare} />
        </div>
        <div className="submenu-bg" />
      </div>

      <div id="menu" className="mobile-navigation">
        <nav className="nav-menu">
          <LangSwitch locale={locale} bare={bare} />
          <ul>
            {NAV.map((item) => (
              <li key={item.id} className={openSub === item.id ? "active" : undefined}>
                <a
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenSub((cur) => (cur === item.id ? null : item.id));
                  }}
                >
                  {t(locale, item.label)}
                </a>
                <div className="submenu" style={{ display: openSub === item.id ? "block" : "none" }}>
                  <ul>
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <LocLink to={c.to}>{t(locale, c.label)}</LocLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mobile-overlay" onClick={() => setOpen(false)} />
    </>
  );
}
