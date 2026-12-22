import {
  COMPANY,
  CONTRACTS,
  COUNTERPARTIES,
  DOCUMENTS,
  FINANCE_YEARS,
  LEDGER_ACCOUNTS,
  ORG_UNITS,
  PARTIES,
  PLANT_OUTPUT,
  PRODUCTS,
  SITES,
  TRADES,
} from "./catalog.ts";
import { ACHIEVEMENT_RECORDS, HISTORY_EVENTS, PATENT_RECORDS, POST_RECORDS } from "./content.ts";
import { PAGE_BLOCKS } from "./copy.ts";
import { CatalogDumpSchema, SCHEMA_VERSION } from "./schema.ts";
import type { TableDef } from "./types.ts";

export const JOIN_KEYS = {
  partyId: "PARTIES.id | COUNTERPARTIES.id",
  siteId: "SITES.id",
  productId: "PRODUCTS.id",
  orgUnitId: "ORG_UNITS.id",
  historyEventId: "HISTORY_EVENTS.id",
  patentId: "PATENT_RECORDS.id",
  postId: "POST_RECORDS.id (board-cmsId; page URLs still use cmsId)",
  contractId: "CONTRACTS.id (empty until ERP feed)",
  tradeId: "TRADES.id (empty until sales/purchase feed)",
  documentId: "DOCUMENTS.id (empty until file store)",
  accountId: "LEDGER_ACCOUNTS.id (empty until chart of accounts)",
} as const;

export const SOURCES = {
  financeAndOutput: "2026-ko-company-intro",
  englishCopy: "2022-en-company-intro",
  sites: "live-emaxsol-plus-2026-intro",
  posts: "live-cms-snapshot",
  patents: "live-cms-snapshot",
  history: "live-cms-plus-2026-intro",
} as const;

export const RULES = [
  "Never rename an EntityId. Downstream DuckDB / ERP / contracts join on it.",
  "Never invent counterparties, contracts, trades, documents, or ledger accounts.",
  "Public pages render publication=public only. Internal rows stay off the website.",
  "Do not copy addresses, phones, CEO, or plant tons into JSX — read the catalog.",
  "The JSON dump is the interchange for company facts and the editorial seed. Live 공고/공지 after launch live in cms_posts.",
  "Fill sockets from a real 거래처 마스터 / ERP / file store. Guessing is a data defect.",
] as const;

export const TABLES: TableDef[] = [
  {
    name: "company",
    pk: ["id"],
    fk: [
      { cols: ["hqSiteId"], ref: "sites.id" },
      { cols: ["seoulSiteId"], ref: "sites.id" },
    ],
  },
  { name: "sites", pk: ["id"], fk: [] },
  { name: "org_units", pk: ["id"], fk: [{ cols: ["siteId"], ref: "sites.id" }] },
  { name: "parties", pk: ["id"], fk: [] },
  { name: "counterparties", pk: ["id"], fk: [], socket: "empty-until-master" },
  { name: "products", pk: ["id"], fk: [] },
  {
    name: "plant_output",
    pk: ["productId", "siteId", "year"],
    fk: [
      { cols: ["productId"], ref: "products.id" },
      { cols: ["siteId"], ref: "sites.id" },
    ],
  },
  { name: "finance_years", pk: ["year"], fk: [] },
  { name: "history_events", pk: ["id"], fk: [] },
  { name: "patents", pk: ["id"], fk: [] },
  { name: "posts", pk: ["id"], fk: [] },
  { name: "achievements", pk: ["id"], fk: [] },
  { name: "page_blocks", pk: ["id"], fk: [] },
  {
    name: "contracts",
    pk: ["id"],
    fk: [{ cols: ["partyId"], ref: "parties.id|counterparties.id" }],
    socket: "empty-until-erp",
  },
  {
    name: "trades",
    pk: ["id"],
    fk: [
      { cols: ["partyId"], ref: "parties.id|counterparties.id" },
      { cols: ["contractId"], ref: "contracts.id" },
      { cols: ["productId"], ref: "products.id" },
      { cols: ["siteId"], ref: "sites.id" },
      { cols: ["accountId"], ref: "ledger_accounts.id" },
    ],
    socket: "empty-until-erp",
  },
  {
    name: "documents",
    pk: ["id"],
    fk: [
      { cols: ["contractId"], ref: "contracts.id" },
      { cols: ["postId"], ref: "posts.id" },
    ],
    socket: "empty-until-files",
  },
  { name: "ledger_accounts", pk: ["id"], fk: [], socket: "empty-until-erp" },
];

export const DUCKDB_HINT = `-- emax-ssot-v${SCHEMA_VERSION}.json
-- 1) Keep ids. 2) Leave empty arrays empty until ERP.
--
-- SELECT s.name.ko, p.name.ko, o.year, o.qty
-- FROM plant_output o
-- JOIN sites s ON s.id = o.siteId
-- JOIN products p ON p.id = o.productId
-- ORDER BY o.year, s.id;
--
-- When 거래처/계약/전표 arrive:
-- INSERT INTO counterparties SELECT * FROM erp_parties;
-- INSERT INTO contracts      SELECT * FROM erp_contracts;
-- INSERT INTO trades         SELECT * FROM erp_ledger
--   WHERE partyId IN (SELECT id FROM counterparties)
--     AND (contractId IS NULL OR contractId IN (SELECT id FROM contracts));`;

export function dumpCatalog() {
  const notices = POST_RECORDS.filter((p) => p.board === "gonggo").length;
  const news = POST_RECORDS.filter((p) => p.board === "news").length;
  const dump = {
    schemaVersion: SCHEMA_VERSION,
    ssot: "emax-solutions-master" as const,
    joinKeys: JOIN_KEYS,
    sockets: {
      counterparties: "empty-until-master" as const,
      contracts: "empty-until-erp" as const,
      trades: "empty-until-erp" as const,
      documents: "empty-until-files" as const,
      ledgerAccounts: "empty-until-erp" as const,
    },
    sources: SOURCES,
    rules: [...RULES],
    tables: TABLES,
    company: COMPANY,
    sites: SITES,
    orgUnits: ORG_UNITS,
    parties: PARTIES,
    counterparties: COUNTERPARTIES,
    products: PRODUCTS,
    plantOutput: PLANT_OUTPUT,
    financeYears: FINANCE_YEARS,
    historyEvents: HISTORY_EVENTS,
    patents: PATENT_RECORDS,
    posts: POST_RECORDS,
    achievements: ACHIEVEMENT_RECORDS,
    pageBlocks: PAGE_BLOCKS,
    contracts: CONTRACTS,
    trades: TRADES,
    documents: DOCUMENTS,
    ledgerAccounts: LEDGER_ACCOUNTS,
    counts: {
      sites: SITES.length,
      historyEvents: HISTORY_EVENTS.length,
      patents: PATENT_RECORDS.length,
      posts: POST_RECORDS.length,
      notices,
      news,
    },
  };
  return CatalogDumpSchema.parse(dump);
}
