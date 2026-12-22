import type { Locale } from "@/lib/i18n";
import { COMPANY, COUNTERPARTIES, PARTIES, SITES } from "./catalog";
import type { Party, Site } from "./types";

export * from "./types";
export {
  COMPANY,
  SITES,
  ORG_UNITS,
  PARTIES,
  COUNTERPARTIES,
  PRODUCTS,
  PLANT_OUTPUT,
  FINANCE_YEARS,
  BD_OUTPUT,
  BIO_OIL_OUTPUT,
  CONTRACTS,
  TRADES,
  DOCUMENTS,
  LEDGER_ACCOUNTS,
} from "./catalog";
export { HISTORY_EVENTS, PATENT_RECORDS, POST_RECORDS, ACHIEVEMENT_RECORDS } from "./content";
export { PAGE_BLOCKS, blocks } from "./copy";
export type { PageBlock } from "./copy";
export { SCHEMA_VERSION } from "./schema";
export { dumpCatalog, JOIN_KEYS, RULES, TABLES, SOURCES, DUCKDB_HINT } from "./dump";
export { HISTORY } from "@/data/history";
export { PATENTS, ACHIEVEMENTS } from "@/data/patents";
export { GONGGO, NEWS } from "@/data/posts";
export type { Post } from "@/data/posts";

export function siteById(id: string): Site {
  const s = SITES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown site: ${id}`);
  return s;
}

export function partyById(id: string): Party {
  const p = [...PARTIES, ...COUNTERPARTIES].find((x) => x.id === id);
  if (!p) throw new Error(`Unknown party: ${id}`);
  return p;
}

export const AFFILIATES = {
  chemical: partyById("emac-chemical"),
  maxsaver: partyById("maxsaver"),
};

export const HQ = siteById(COMPANY.hqSiteId);
export const SEOUL = siteById(COMPANY.seoulSiteId);

export function publicParties(): Party[] {
  return PARTIES.filter((p) => p.publication === "public" && p.kind !== "self");
}

export function fmtStaff(n: number | undefined, locale: Locale) {
  if (n == null) return undefined;
  return { ko: `${n}명`, en: String(n) };
}

export function fmtArea(m2: number | undefined): string | undefined {
  if (m2 == null) return undefined;
  return `${m2.toLocaleString("en-US")}㎡`;
}

export function siteLine(site: Site, locale: Locale) {
  return locale === "en" ? site.address.en : site.address.ko;
}
