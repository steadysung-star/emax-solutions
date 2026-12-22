import type {
  Company,
  Contract,
  Document,
  FinanceYear,
  LedgerAccount,
  OrgUnit,
  Party,
  PlantOutput,
  Product,
  Site,
  Trade,
} from "./types";

/**
 * EMAX Solutions master data. One place.
 * Pages, footer, JSON dump, and later DuckDB/ERP all read this.
 * Do not copy addresses / phones / CEO / output tons into JSX.
 */
export const COMPANY: Company = {
  id: "emax-solutions",
  legalName: { ko: "주식회사 이맥솔루션", en: "EMAX Solutions Co., Ltd." },
  tradeName: { ko: "이맥솔루션", en: "EMAX Solutions" },
  ceo: { ko: "임대재", en: "Lim Dae-jae" },
  founded: "2002-06-25",
  domain: "emaxsol.com",
  dartQuery: "이맥솔루션",
  brand: { orange: "#ee7300", lime: "#c3d600" },
  hqSiteId: "site-suncheon",
  seoulSiteId: "site-seoul",
};

export const SITES: Site[] = [
  {
    id: "site-suncheon",
    kind: "hq-plant",
    name: { ko: "순천공장 (본사)", en: "Suncheon Plant (HQ)" },
    image: "/images/sub/sub0104_1.jpg",
    address: { ko: "전남 순천시 서면 곰배미길 63", en: "63 Gombaemi-gil, Seomyeon, Suncheon, Jeonnam, Korea" },
    extra: { ko: "(지번) 구상리 143-3  (우) 57903", en: "Lot: Gusang-ri 143-3  ·  57903" },
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3268.887012119574!2d127.54636837726896!3d34.98449477282009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x356e0e06628546e5%3A0x53107dc8d8875cc!2z7KCE652864Ko64-EIOyInOyynOyLnCDshJzrqbQg6rOw67Cw66-46ri4IDYz!5e0!3m2!1sko!2skr!4v1697084323272!5m2!1sko!2skr",
    role: { ko: "바이오디젤 생산", en: "Biodiesel production" },
    staff: 18,
    areaM2: 8387,
    tel: "061-755-7295",
    fax: "061-755-7294",
    postal: "57903",
  },
  {
    id: "site-jeongeup",
    kind: "plant",
    name: { ko: "정읍공장", en: "Jeongeup Plant" },
    image: "/images/sub/sub0104_2.jpg",
    address: { ko: "전북 정읍시 공단1길 51", en: "51 Gongdan 1-gil, Jeongeup, Jeonbuk, Korea" },
    extra: { ko: "(지번) 영파동 456  (우) 56154", en: "Lot: Yeongpa-dong 456  ·  56154" },
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3243.6841437284284!2d126.84247577728487!3d35.61085717260995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3571b1684cc8bcad%3A0x50dffce975126ddc!2z7KCE652867aB64-EIOygleydjeyLnCDqs7Xri6gx6ri4IDUx!5e0!3m2!1sko!2skr!4v1697084427949!5m2!1sko!2skr",
    role: { ko: "바이오디젤·중유 생산, 임가공", en: "Biodiesel & bio heavy oil, toll processing" },
    staff: 31,
    areaM2: 16555,
    tel: "063-534-7295",
    fax: "061-531-7294",
    postal: "56154",
  },
  {
    id: "site-daejeon",
    kind: "rnd",
    name: { ko: "대전연구소", en: "Daejeon R&D Center" },
    image: "/images/sub/sub0104_3.jpg",
    address: {
      ko: "대전광역시 유성구 유성대로 1184번길 38",
      en: "38 Yuseong-daero 1184beon-gil, Yuseong-gu, Daejeon, Korea",
    },
    extra: { ko: "(지번) 신성동 490  (우) 34109", en: "Lot: Sinseong-dong 490  ·  34109" },
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3211.694901548783!2d127.35168517730533!3d36.39237927236632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35654a444435ecad%3A0x14a20a7efe934c77!2z64yA7KCE6rSR7Jet7IucIOycoOyEseq1rCDsnKDshLHrjIDroZwxMTg067KI6ri4IDM4!5e0!3m2!1sko!2skr!4v1697084456796!5m2!1sko!2skr",
    role: { ko: "연구개발", en: "Research & development" },
    staff: 4,
    areaM2: 2019,
    tel: "042-867-5222",
    fax: "042-867-5227",
    postal: "34109",
  },
  {
    id: "site-seoul",
    kind: "office",
    name: { ko: "서울사무소", en: "Seoul Office" },
    image: "/images/sub/sub0104_4.jpg",
    address: {
      ko: "서울시 서초구 청계산로 203(신원동) 내곡드림시티 1차 401~403호",
      en: "401–403, Naegok Dream City 1, 203 Cheonggyesan-ro, Seocho-gu, Seoul, Korea",
    },
    extra: { ko: "(지번) 신원동 205-1  (우) 06802", en: "Lot: Sinwon-dong 205-1  ·  06802" },
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3167.5700477690084!2d127.05362457733325!3d37.44726057206984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca7260edc4d83%3A0x4f6e900c61bc7a54!2z64K06rOh65Oc66a87Iuc7YuwMeywqA!5e0!3m2!1sko!2skr!4v1697084474172!5m2!1sko!2skr",
    role: { ko: "에너지영업, 관리", en: "Energy sales & administration" },
    staff: 13,
    tel: "02-6096-5670",
    fax: "02-6096-5677",
    postal: "06802",
  },
  {
    id: "site-hochiminh",
    kind: "overseas",
    name: { ko: "호치민법인 (베트남)", en: "Ho Chi Minh Subsidiary (Vietnam)" },
    image: "/images/sub/sub0104_5.jpg",
    address: {
      ko: "12F, Diamond Plaza, 34 Le Duan street, Ben Nghe ward, District 1, Ho Chi Minh City, Vietnam",
      en: "12F, Diamond Plaza, 34 Le Duan St., Ben Nghe Ward, Dist. 1, Ho Chi Minh City, Vietnam",
    },
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.395542095487!2d106.69591977685496!3d10.780986989368119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f37cade9cef%3A0x89a11cd90293c6cc!2z64uk7J207JWE66qs65OcIO2UjOudvOyekA!5e0!3m2!1sko!2skr!4v1697084519749!5m2!1sko!2skr",
    role: { ko: "EP, Recycled resin, General resin 등 판매", en: "EP, recycled and general resins" },
    staff: 6,
    tel: "028-7303-1235",
  },
];

export const ORG_UNITS: OrgUnit[] = [
  {
    id: "org-mgmt",
    title: { ko: "관리본부", en: "Management" },
    siteId: "site-seoul",
    teams: [{ id: "org-mgmt-admin", name: { ko: "관리", en: "Administration" } }],
  },
  {
    id: "org-sales",
    title: { ko: "영업부문", en: "Sales" },
    siteId: "site-seoul",
    teams: [],
  },
  {
    id: "org-suncheon",
    title: { ko: "순천공장", en: "Suncheon Plant" },
    siteId: "site-suncheon",
    teams: [
      { id: "org-suncheon-admin", name: { ko: "공장관리", en: "Plant Admin" } },
      { id: "org-suncheon-prod", name: { ko: "생산", en: "Production" } },
    ],
  },
  {
    id: "org-jeongeup",
    title: { ko: "정읍공장", en: "Jeongeup Plant" },
    siteId: "site-jeongeup",
    teams: [
      { id: "org-jeongeup-admin", name: { ko: "공장관리", en: "Plant Admin" } },
      { id: "org-jeongeup-prod", name: { ko: "생산", en: "Production" } },
      { id: "org-jeongeup-env", name: { ko: "환경기술", en: "Env. Tech" } },
    ],
  },
  {
    id: "org-daejeon",
    title: { ko: "대전연구소", en: "Daejeon R&D" },
    siteId: "site-daejeon",
    teams: [{ id: "org-daejeon-energy", name: { ko: "에너지연구", en: "Energy Research" } }],
  },
  {
    id: "org-overseas",
    title: { ko: "해외영업부문", en: "Overseas Sales" },
    siteId: "site-hochiminh",
    teams: [{ id: "org-hcmc", name: { ko: "호치민 본부", en: "Ho Chi Minh HQ" } }],
  },
];

export const PARTIES: Party[] = [
  {
    id: "emax-solutions",
    kind: "self",
    publication: "public",
    name: { ko: "주식회사 이맥솔루션", en: "EMAX Solutions Co., Ltd." },
    href: "https://www.emaxsol.com/",
  },
  {
    id: "emac-chemical",
    kind: "affiliate",
    publication: "public",
    name: { ko: "(주)이맥케미칼", en: "EMAC Chemical" },
    href: "https://emacchemical.com/",
    logo: "/images/affiliates/emac-chemical-logo.png",
    note: {
      ko: "바이오케미칼, 석유제품 첨가제, 케미칼 트레이딩 · 대전",
      en: "Biochemicals, fuel additives, chemical trading — Daejeon",
    },
  },
  {
    id: "maxsaver",
    kind: "affiliate",
    publication: "public",
    name: { ko: "MAXSAVER", en: "MAXSAVER" },
    href: "https://www.maxsaver.co.kr/",
    logo: "/images/affiliates/maxsaver.png",
    note: {
      ko: "이맥케미칼 차량용 첨가제 공식몰",
      en: "Official shop for EMAC Chemical’s vehicle additives",
    },
  },
];

/** Empty until a 거래처 마스터 is confirmed. Do not publish guesses. */
export const COUNTERPARTIES: Party[] = [];

export const PRODUCTS: Product[] = [
  {
    id: "prod-biodiesel",
    kind: "biodiesel",
    publication: "public",
    name: { ko: "바이오디젤", en: "Biodiesel" },
    unit: "kL",
  },
  {
    id: "prod-bio-heavy-oil",
    kind: "bio-heavy-oil",
    publication: "public",
    name: { ko: "바이오중유", en: "Bio Heavy Oil" },
    unit: "kL",
  },
];

/** Source: 2026 company intro. Do not edit a chart independently of this table. */
export const PLANT_OUTPUT: PlantOutput[] = [
  { productId: "prod-biodiesel", siteId: "site-jeongeup", year: 2022, qty: 45794, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-jeongeup", year: 2023, qty: 51292, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-jeongeup", year: 2024, qty: 33555, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-jeongeup", year: 2025, qty: 26062, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-suncheon", year: 2022, qty: 53445, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-suncheon", year: 2023, qty: 69798, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-suncheon", year: 2024, qty: 53538, unit: "kL" },
  { productId: "prod-biodiesel", siteId: "site-suncheon", year: 2025, qty: 30536, unit: "kL" },
  { productId: "prod-bio-heavy-oil", siteId: "site-jeongeup", year: 2023, qty: 39000, unit: "kL" },
  { productId: "prod-bio-heavy-oil", siteId: "site-jeongeup", year: 2024, qty: 63000, unit: "kL" },
  { productId: "prod-bio-heavy-oil", siteId: "site-jeongeup", year: 2025, qty: 30000, unit: "kL" },
];

function outputSeries(productId: string, siteId: string, years: readonly number[]) {
  return years.map((year) => {
    const row = PLANT_OUTPUT.find((r) => r.productId === productId && r.siteId === siteId && r.year === year);
    if (!row) throw new Error(`Missing plant output ${productId} ${siteId} ${year}`);
    return row.qty;
  });
}

export const BD_OUTPUT = {
  years: ["2022", "2023", "2024", "2025"] as const,
  jeongeup: outputSeries("prod-biodiesel", "site-jeongeup", [2022, 2023, 2024, 2025]),
  suncheon: outputSeries("prod-biodiesel", "site-suncheon", [2022, 2023, 2024, 2025]),
};

export const BIO_OIL_OUTPUT = {
  years: ["2023", "2024", "2025"] as const,
  jeongeup: outputSeries("prod-bio-heavy-oil", "site-jeongeup", [2023, 2024, 2025]),
};

/** KRW 억 원. Source: 2026 company intro. */
export const FINANCE_YEARS: FinanceYear[] = [
  { year: 2023, sales: 2384.6, operating: 36.2, net: 24.6, assets: 675.3, liabilities: 573.4, equity: 101.9, currency: "KRW-eok" },
  { year: 2024, sales: 1822.7, operating: -31.3, net: -61.1, assets: 585.5, liabilities: 552.8, equity: 32.7, currency: "KRW-eok" },
  { year: 2025, sales: 1438.9, operating: -18.3, net: -34.2, assets: 412.5, liabilities: 392.3, equity: 20.2, currency: "KRW-eok" },
];

/**
 * Sockets for later 계약/매출/매입/계약서/계정과목.
 * Website never invents rows here. Fill from ERP / 거래처 마스터 only.
 */
export const CONTRACTS: Contract[] = [];
export const TRADES: Trade[] = [];
export const DOCUMENTS: Document[] = [];
export const LEDGER_ACCOUNTS: LedgerAccount[] = [];
