import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LocLink } from "@/components/LocLink";
import { t, useLocale } from "@/lib/i18n";
import { publicParties } from "@/ssot";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [{ title: "이맥솔루션" }],
  }),
});

export function Home() {
  const locale = useLocale();
  const CARDS = [
    {
      to: "/about/ceo",
      img: "/images/main/sec2_1.jpg",
      desc: { ko: "CEO인사말, 회사개요, 조직도, 연혁, 사업장, 관계사", en: "Greeting, overview, organization, history, sites, affiliates" },
      title: { ko: "회사소개", en: "About Us" },
    },
    {
      to: "/business/biodiesel",
      img: "/images/main/sec2_2.jpg",
      desc: { ko: "바이오디젤, 바이오중유, 베트남 사업", en: "Biodiesel, bio heavy oil, Vietnam" },
      title: { ko: "사업소개", en: "Business" },
    },
    {
      to: "/esg/environment",
      img: "/images/main/sec2_3.jpg",
      desc: { ko: "환경경영, 안전경영, 윤리경영", en: "Environment, safety, ethics" },
      title: { ko: "지속가능경영", en: "Sustainability" },
    },
  ] as const;

  const PILLARS = [
    {
      no: "01",
      to: "/business/biodiesel",
      title: { ko: "바이오디젤", en: "Biodiesel" },
      text: {
        ko: "동·식물성 유지로 만든 순도 96.5% 이상 FAME. 순천·정읍에서 생산합니다.",
        en: "FAME of 96.5%+ purity from animal and vegetable oils, produced in Suncheon and Jeongeup.",
      },
    },
    {
      no: "02",
      to: "/business/bio-heavy-oil",
      title: { ko: "바이오중유", en: "Bio Heavy Oil" },
      text: {
        ko: "바이오디젤 부산물 등을 품질기준에 맞게 변환한 발전용 석유대체 재생에너지.",
        en: "Petroleum-substitute renewable fuel for power generation, converted from biodiesel by-products.",
      },
    },
    {
      no: "03",
      to: "/business/vietnam",
      title: { ko: "베트남 사업", en: "Vietnam" },
      text: {
        ko: "현지 한국 기업 수요에 맞춰 EP·재생수지·케미칼을 소싱·공급합니다.",
        en: "Sourcing EP, recycled resins and chemicals for Korean manufacturers in Vietnam.",
      },
    },
  ] as const;

  return (
    <div id="wrapper">
      <Header />
      <div id="container">
        <div className="only-desktop">
          <div className="main-visual">
            <div className="items">
              <div className="item">
                <div
                  className="img animated zoomOutImage"
                  style={{ backgroundImage: "url('/images/main/hero.jpg')" }}
                />
                <div className="txt">
                  <strong>EMAX solutions</strong>
                  <p>
                    {locale === "en"
                      ? "A renewable-energy specialist"
                      : "친환경 신재생에너지 전문기업"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="only-mobile">
          <div className="main-visual">
            <div className="items">
              <div className="item">
                <div className="img" style={{ backgroundImage: "url('/images/main/hero-sm.jpg')" }}>
                  <img src="/images/main/hero-sm.jpg" alt="EMAX solutions" />
                </div>
                <div className="txt">
                  <strong>EMAX solutions</strong>
                  <p>
                    {locale === "en"
                      ? "A renewable-energy specialist"
                      : "친환경 신재생에너지 전문기업"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="main-sec2">
          <div className="contain">
            <div className="m-tit">
              <h3>ABOUT US</h3>
              <p className="fz18">
                {locale === "en" ? "Biodiesel · Bio heavy oil · Vietnam" : "바이오디젤 · 바이오중유 · 베트남 사업"}
              </p>
            </div>
            <div className="home-pillars">
              {PILLARS.map((p) => (
                <LocLink to={p.to} className="pillar" key={p.no}>
                  <span className="no">{p.no}</span>
                  <strong>{t(locale, p.title)}</strong>
                  <p>{t(locale, p.text)}</p>
                  <div className="more">MORE VIEW +</div>
                </LocLink>
              ))}
            </div>
            <ul>
              {CARDS.map((c) => (
                <li key={c.to}>
                  <LocLink to={c.to}>
                    <div className="img">
                      <img src={c.img} alt="" />
                    </div>
                    <div className="cnt">
                      <p>{t(locale, c.desc)}</p>
                      <strong>{t(locale, c.title)}</strong>
                      <div className="moreview">MORE VIEW +</div>
                    </div>
                  </LocLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="home-aff">
          <div className="contain">
            <div className="m-tit">
              <h3>{locale === "en" ? "AFFILIATE" : "관계사"}</h3>
              <p className="fz18">
                {publicParties()
                  .map((p) => t(locale, p.name))
                  .join(locale === "en" ? " · " : " · ")}
              </p>
            </div>
            <div className="pair">
              {publicParties().map((p) => (
                <a
                  key={p.id}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`aff-card${p.id === "maxsaver" ? " maxs" : ""}`}
                >
                  {p.logo ? <img src={p.logo} alt="" /> : null}
                  <div>
                    <strong>{t(locale, p.name)}</strong>
                    {p.note ? <p>{t(locale, p.note)}</p> : null}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
