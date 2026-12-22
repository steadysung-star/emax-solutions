import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SubPage } from "@/components/SubPage";
import { LOCATIONS } from "@/data/locations";
import { t, useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/about/locations")({
  component: Page,
  head: () => ({ meta: [{ title: "사업장 | 이맥솔루션" }] }),
});

export function Page() {
  const locale = useLocale();
  const [i, setI] = useState(0);
  const loc = LOCATIONS[i];
  const prev = () => setI((v) => (v === 0 ? LOCATIONS.length - 1 : v - 1));
  const next = () => setI((v) => (v === LOCATIONS.length - 1 ? 0 : v + 1));

  return (
    <SubPage section="about" currentTo="/about/locations" wide>
      <div className="loc-meta">
        {LOCATIONS.map((s, idx) => (
          <button
            type="button"
            key={s.name.ko}
            onClick={() => setI(idx)}
            style={{
              border: 0,
              background: "transparent",
              fontWeight: idx === i ? 700 : 500,
              color: idx === i ? "#ee7300" : "#666",
            }}
          >
            {t(locale, s.name)}
            {s.staff ? ` · ${t(locale, s.staff)}` : ""}
          </button>
        ))}
      </div>
      <div className="business-place place-slider">
        <div className="item">
          <div className="image">
            <div className="img">
              <img src={loc.image} alt={t(locale, loc.name)} />
            </div>
            <div className="name">{t(locale, loc.name)}</div>
          </div>
          <div className="bot">
            <div className="map">
              <iframe
                title={t(locale, loc.name)}
                src={loc.map}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="directions">
              <div className="address-info">
                <p className="addr">{t(locale, loc.address)}</p>
                {loc.extra ? (
                  <p className="etc">
                    {t(locale, loc.extra)
                      .split("  ")
                      .map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                  </p>
                ) : null}
              </div>
              <div className="contact-info">
                {loc.contacts.map((c) => (
                  <dl key={c.label.ko}>
                    <dt className={c.icon}>{t(locale, c.label)}</dt>
                    <dd>{t(locale, c.value)}</dd>
                  </dl>
                ))}
              </div>
            </div>
          </div>
        </div>
        <button type="button" className="place-nav prev" onClick={prev}>
          {locale === "en" ? "Prev" : "이전"}
        </button>
        <button type="button" className="place-nav next" onClick={next}>
          {locale === "en" ? "Next" : "다음"}
        </button>
      </div>
    </SubPage>
  );
}
