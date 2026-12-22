import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { SubPage } from "@/components/SubPage";
import { LocLink } from "@/components/LocLink";
import { PATENTS } from "@/ssot";
import { useLocale } from "@/lib/i18n";

export const Route = createFileRoute("/rd/patents")({
  component: Page,
  validateSearch: (s: Record<string, unknown>) => ({
    page: Number(s.page ?? 1) || 1,
  }),
  head: () => ({ meta: [{ title: "특허 및 주요성과 | 이맥솔루션" }] }),
});

const PER = 12;

export function Page() {
  const locale = useLocale();
  const en = locale === "en";
  const search = useSearch({ strict: false }) as { page?: number };
  const page = Number(search.page ?? 1) || 1;
  const navigate = useNavigate();
  const total = Math.ceil(PATENTS.length / PER);
  const safe = Math.min(Math.max(page, 1), total);
  const slice = PATENTS.slice((safe - 1) * PER, safe * PER);
  const go = (p: number) =>
    navigate({ to: (en ? "/en/rd/patents" : "/rd/patents") as never, search: { page: p } as never });

  return (
    <SubPage section="rd" currentTo="/rd/patents">
      <ul className="ip-stats">
        <li>
          <b>25</b>
          <span>{en ? "Patents granted" : "특허 보유"}</span>
        </li>
        <li>
          <b>10</b>
          <span>{en ? "Licenses" : "기술실시"}</span>
        </li>
        <li>
          <b>5</b>
          <span>{en ? "Applications" : "특허출원"}</span>
        </li>
      </ul>
      <div className="tabmenu doc-cnt100">
        <ul>
          <li className="active">
            <LocLink to="/rd/patents">{en ? "Patents / IP" : "특허 / 지식재산권"}</LocLink>
          </li>
          <li>
            <LocLink to="/rd/achievements">{en ? "Key results" : "주요성과"}</LocLink>
          </li>
        </ul>
      </div>
      <div className="patent-slide fz18 fw500">
        <div className="items">
          {slice.map((p) => (
            <div className="item" key={p.regNo + p.name}>
              <div className="thumb">
                <img src={p.image ?? "/images/bbs/noimg5x5.gif"} alt={p.name} />
              </div>
              <p>{p.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="tb-3 tablescroll">
        <table>
          <thead>
            <tr>
              <th>{en ? "Title" : "명칭"}</th>
              <th>{en ? "Filed / Granted" : "출원 / 등록일자"}</th>
              <th>{en ? "Application / Registration no." : "출원 / 등록번호"}</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((p) => (
              <tr key={p.regNo}>
                <td>{p.name}</td>
                <td>
                  ({en ? "filed" : "출원"}) {p.applied} <br /> ({en ? "granted" : "등록"}) {p.registered}
                </td>
                <td>
                  ({en ? "app." : "출원"}) {p.appNo} <br />
                  ({en ? "reg." : "등록"}) {p.regNo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="paginate">
        <button type="button" className="direction first" disabled={safe === 1} onClick={() => go(1)}>
          <span>{en ? "First" : "처음페이지"}</span>
        </button>
        {Array.from({ length: total }, (_, i) => i + 1).map((n) =>
          n === safe ? (
            <strong key={n}>{n}</strong>
          ) : (
            <button type="button" key={n} onClick={() => go(n)}>
              {n}
            </button>
          ),
        )}
        <button type="button" className="direction last" disabled={safe === total} onClick={() => go(total)}>
          <span>{en ? "Last" : "마지막페이지"}</span>
        </button>
      </div>
    </SubPage>
  );
}
