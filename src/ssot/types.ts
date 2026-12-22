import type { Text } from "@/lib/i18n";

/** Stable ids — never rename. DuckDB / ERP / contracts join on these. */
export type EntityId = string;

export type PartyKind = "self" | "affiliate" | "customer" | "supplier" | "bank" | "gov" | "other";

export type SiteKind = "hq-plant" | "plant" | "rnd" | "office" | "overseas";

export type Publication = "public" | "internal" | "unverified";

export type ProductKind = "biodiesel" | "bio-heavy-oil" | "other";

export type Company = {
  id: EntityId;
  legalName: Text;
  tradeName: Text;
  ceo: Text;
  founded: string;
  domain: string;
  dartQuery: string;
  brand: { orange: string; lime: string };
  hqSiteId: EntityId;
  seoulSiteId: EntityId;
};

export type Site = {
  id: EntityId;
  kind: SiteKind;
  name: Text;
  image: string;
  address: Text;
  extra?: Text;
  map: string;
  role: Text;
  staff?: number;
  areaM2?: number;
  tel?: string;
  fax?: string;
  postal?: string;
};

export type OrgUnit = {
  id: EntityId;
  title: Text;
  siteId?: EntityId;
  teams: { id: EntityId; name: Text }[];
};

export type Party = {
  id: EntityId;
  kind: PartyKind;
  publication: Publication;
  name: Text;
  href?: string;
  logo?: string;
  note?: Text;
  /** Join key for a future 거래처 마스터. Empty until confirmed. */
  bizNo?: string;
};

export type Product = {
  id: EntityId;
  kind: ProductKind;
  publication: Publication;
  name: Text;
  unit: string;
};

export type PlantOutput = {
  productId: EntityId;
  siteId: EntityId;
  year: number;
  qty: number;
  unit: string;
};

export type FinanceYear = {
  year: number;
  sales: number;
  operating: number;
  net: number;
  assets: number;
  liabilities: number;
  equity: number;
  currency: "KRW-eok";
};

export type HistoryEvent = {
  id: EntityId;
  year: number;
  month: Text;
  text: Text;
  siteIds: EntityId[];
  productIds: EntityId[];
  partyIds: EntityId[];
  publication: Publication;
};

export type PatentRecord = {
  id: EntityId;
  name: Text;
  applied: string;
  registered: string;
  appNo: string;
  regNo: string;
  image?: string;
  publication: Publication;
};

export type PostRecord = {
  id: EntityId;
  cmsId: string;
  board: "gonggo" | "news";
  title: string;
  author: string;
  date: string;
  views: number;
  notice?: boolean;
  body: string;
  publication: Publication;
};

export type AchievementRecord = {
  id: EntityId;
  period: string;
  items: string[];
  publication: Publication;
};

/** Future join — do not invent rows. Website does not display these until a system feeds them. */
export type Contract = {
  id: EntityId;
  partyId: EntityId;
  productId?: EntityId;
  title: Text;
  kind: "sale" | "purchase" | "toll" | "other";
  start?: string;
  end?: string;
  status: "draft" | "active" | "ended";
  documentIds?: EntityId[];
};

export type Trade = {
  id: EntityId;
  partyId: EntityId;
  contractId?: EntityId;
  productId?: EntityId;
  siteId?: EntityId;
  accountId?: EntityId;
  direction: "sale" | "purchase";
  qty?: number;
  unit?: string;
  amount?: number;
  currency?: "KRW";
  date: string;
};

export type Document = {
  id: EntityId;
  kind: "contract-file" | "notice-attachment" | "other";
  title: Text;
  href?: string;
  contractId?: EntityId;
  postId?: EntityId;
};

export type LedgerAccount = {
  id: EntityId;
  code: string;
  name: Text;
  kind: "revenue" | "cogs" | "expense" | "asset" | "liability" | "equity";
};

export type TableDef = {
  name: string;
  pk: string[];
  fk: { cols: string[]; ref: string }[];
  socket?: "empty-until-master" | "empty-until-erp" | "empty-until-files";
};
