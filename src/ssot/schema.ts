import { z } from "zod";

const Text = z.object({ ko: z.string(), en: z.string() });

export const SCHEMA_VERSION = "1.2.0";

export const CompanySchema = z.object({
  id: z.string(),
  legalName: Text,
  tradeName: Text,
  ceo: Text,
  founded: z.string(),
  domain: z.string(),
  dartQuery: z.string(),
  brand: z.object({ orange: z.string(), lime: z.string() }),
  hqSiteId: z.string(),
  seoulSiteId: z.string(),
});

export const SiteSchema = z.object({
  id: z.string(),
  kind: z.enum(["hq-plant", "plant", "rnd", "office", "overseas"]),
  name: Text,
  image: z.string(),
  address: Text,
  extra: Text.optional(),
  map: z.string(),
  role: Text,
  staff: z.number().optional(),
  areaM2: z.number().optional(),
  tel: z.string().optional(),
  fax: z.string().optional(),
  postal: z.string().optional(),
});

export const OrgUnitSchema = z.object({
  id: z.string(),
  title: Text,
  siteId: z.string().optional(),
  teams: z.array(z.object({ id: z.string(), name: Text })),
});

export const PartySchema = z.object({
  id: z.string(),
  kind: z.enum(["self", "affiliate", "customer", "supplier", "bank", "gov", "other"]),
  publication: z.enum(["public", "internal", "unverified"]),
  name: Text,
  href: z.string().optional(),
  logo: z.string().optional(),
  note: Text.optional(),
  bizNo: z.string().optional(),
});

export const ProductSchema = z.object({
  id: z.string(),
  kind: z.enum(["biodiesel", "bio-heavy-oil", "other"]),
  publication: z.enum(["public", "internal", "unverified"]),
  name: Text,
  unit: z.string(),
});

export const PlantOutputSchema = z.object({
  productId: z.string(),
  siteId: z.string(),
  year: z.number(),
  qty: z.number(),
  unit: z.string(),
});

export const FinanceYearSchema = z.object({
  year: z.number(),
  sales: z.number(),
  operating: z.number(),
  net: z.number(),
  assets: z.number(),
  liabilities: z.number(),
  equity: z.number(),
  currency: z.literal("KRW-eok"),
});

export const HistoryEventSchema = z.object({
  id: z.string(),
  year: z.number(),
  month: Text,
  text: Text,
  siteIds: z.array(z.string()),
  productIds: z.array(z.string()),
  partyIds: z.array(z.string()),
  publication: z.enum(["public", "internal", "unverified"]),
});

export const PatentRecordSchema = z.object({
  id: z.string(),
  name: Text,
  applied: z.string(),
  registered: z.string(),
  appNo: z.string(),
  regNo: z.string(),
  image: z.string().optional(),
  publication: z.enum(["public", "internal", "unverified"]),
});

export const PostRecordSchema = z.object({
  id: z.string(),
  cmsId: z.string(),
  board: z.enum(["gonggo", "news"]),
  title: z.string(),
  author: z.string(),
  date: z.string(),
  views: z.number(),
  notice: z.boolean().optional(),
  body: z.string(),
  publication: z.enum(["public", "internal", "unverified"]),
});

export const AchievementRecordSchema = z.object({
  id: z.string(),
  period: z.string(),
  items: z.array(z.string()),
  publication: z.enum(["public", "internal", "unverified"]),
});

export const ContractSchema = z.object({
  id: z.string(),
  partyId: z.string(),
  productId: z.string().optional(),
  title: Text,
  kind: z.enum(["sale", "purchase", "toll", "other"]),
  start: z.string().optional(),
  end: z.string().optional(),
  status: z.enum(["draft", "active", "ended"]),
  documentIds: z.array(z.string()).optional(),
});

export const TradeSchema = z.object({
  id: z.string(),
  partyId: z.string(),
  contractId: z.string().optional(),
  productId: z.string().optional(),
  siteId: z.string().optional(),
  accountId: z.string().optional(),
  direction: z.enum(["sale", "purchase"]),
  qty: z.number().optional(),
  unit: z.string().optional(),
  amount: z.number().optional(),
  currency: z.literal("KRW").optional(),
  date: z.string(),
});

export const DocumentSchema = z.object({
  id: z.string(),
  kind: z.enum(["contract-file", "notice-attachment", "other"]),
  title: Text,
  href: z.string().optional(),
  contractId: z.string().optional(),
  postId: z.string().optional(),
});

export const PageBlockSchema = z.object({
  id: z.string(),
  page: z.enum(["about.ceo", "esg.environment", "esg.ethics", "esg.safety"]),
  kind: z.enum(["title", "lead", "paragraph", "item", "file"]),
  text: Text,
  children: z.array(Text).optional(),
});

export const LedgerAccountSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: Text,
  kind: z.enum(["revenue", "cogs", "expense", "asset", "liability", "equity"]),
});

export const TableDefSchema = z.object({
  name: z.string(),
  pk: z.array(z.string()),
  fk: z.array(z.object({ cols: z.array(z.string()), ref: z.string() })),
  socket: z.enum(["empty-until-master", "empty-until-erp", "empty-until-files"]).optional(),
});

export const CatalogDumpSchema = z.object({
  schemaVersion: z.string(),
  ssot: z.literal("emax-solutions-master"),
  joinKeys: z.record(z.string(), z.string()),
  sockets: z.object({
    counterparties: z.literal("empty-until-master"),
    contracts: z.literal("empty-until-erp"),
    trades: z.literal("empty-until-erp"),
    documents: z.literal("empty-until-files"),
    ledgerAccounts: z.literal("empty-until-erp"),
  }),
  sources: z.record(z.string(), z.string()),
  rules: z.array(z.string()),
  tables: z.array(TableDefSchema),
  company: CompanySchema,
  sites: z.array(SiteSchema),
  orgUnits: z.array(OrgUnitSchema),
  parties: z.array(PartySchema),
  counterparties: z.array(PartySchema),
  products: z.array(ProductSchema),
  plantOutput: z.array(PlantOutputSchema),
  financeYears: z.array(FinanceYearSchema),
  historyEvents: z.array(HistoryEventSchema),
  patents: z.array(PatentRecordSchema),
  posts: z.array(PostRecordSchema),
  achievements: z.array(AchievementRecordSchema),
  pageBlocks: z.array(PageBlockSchema),
  contracts: z.array(ContractSchema),
  trades: z.array(TradeSchema),
  documents: z.array(DocumentSchema),
  ledgerAccounts: z.array(LedgerAccountSchema),
  counts: z.object({
    sites: z.number(),
    historyEvents: z.number(),
    patents: z.number(),
    posts: z.number(),
    notices: z.number(),
    news: z.number(),
  }),
});
