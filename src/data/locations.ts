import { BD_OUTPUT, BIO_OIL_OUTPUT, FINANCE_YEARS, SITES } from "@/ssot";
import type { Text } from "@/lib/i18n";

export type SiteLocation = {
  name: Text;
  image: string;
  address: Text;
  extra?: Text;
  map: string;
  role: Text;
  staff: Text;
  area?: string;
  contacts: { icon: "ico1" | "ico2" | "ico3" | "ico4"; label: Text; value: Text }[];
};

export const LOCATIONS: SiteLocation[] = SITES.map((s) => {
  const contacts: SiteLocation["contacts"] = [];
  if (s.tel) contacts.push({ icon: "ico1", label: { ko: "대표번호", en: "Tel" }, value: { ko: s.tel, en: s.tel } });
  if (s.fax) contacts.push({ icon: "ico2", label: { ko: "팩스번호", en: "Fax" }, value: { ko: s.fax, en: s.fax } });
  if (s.areaM2) {
    const area = `${s.areaM2.toLocaleString("en-US")}㎡`;
    contacts.push({
      icon: "ico3",
      label: { ko: s.kind === "rnd" ? "면적" : "공장규모", en: "Site area" },
      value: { ko: area, en: area },
    });
  }
  contacts.push({ icon: "ico4", label: { ko: "주 기능", en: "Function" }, value: s.role });
  return {
    name: s.name,
    image: s.image,
    address: s.address,
    extra: s.extra,
    map: s.map,
    role: s.role,
    staff: s.staff != null ? { ko: `${s.staff}명`, en: String(s.staff) } : { ko: "", en: "" },
    area: s.areaM2 != null ? `${s.areaM2.toLocaleString("en-US")}㎡` : undefined,
    contacts,
  };
});

export const FINANCE = {
  years: FINANCE_YEARS.map((y) => String(y.year)),
  balance: {
    assets: FINANCE_YEARS.map((y) => y.assets),
    liabilities: FINANCE_YEARS.map((y) => y.liabilities),
    equity: FINANCE_YEARS.map((y) => y.equity),
  },
  income: {
    sales: FINANCE_YEARS.map((y) => y.sales),
    operating: FINANCE_YEARS.map((y) => y.operating),
    net: FINANCE_YEARS.map((y) => y.net),
  },
};

export { BD_OUTPUT, BIO_OIL_OUTPUT };
