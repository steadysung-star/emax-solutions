import { HISTORY } from "../data/history.ts";
import { ACHIEVEMENTS, PATENTS } from "../data/patents.ts";
import { GONGGO, NEWS } from "../data/posts.ts";
import type { AchievementRecord, HistoryEvent, PatentRecord, PostRecord } from "./types.ts";

/**
 * Optional FKs from a history line onto master ids.
 * Key = `${year}:${itemIndex}` in the HISTORY source order.
 * Only link what the sentence actually names — never invent a party.
 */
const HISTORY_LINKS: Record<string, { siteIds?: string[]; productIds?: string[]; partyIds?: string[] }> = {
  "2024:0": { partyIds: ["emac-chemical"] },
  "2023:1": { siteIds: ["site-jeongeup"] },
  "2023:2": { siteIds: ["site-jeongeup"], productIds: ["prod-bio-heavy-oil"] },
  "2022:0": { siteIds: ["site-suncheon"], productIds: ["prod-biodiesel"] },
  "2021:0": { siteIds: ["site-jeongeup"] },
  "2021:1": { siteIds: ["site-suncheon"] },
  "2018:0": { siteIds: ["site-daejeon"] },
  "2018:1": { siteIds: ["site-hochiminh"] },
  "2018:2": { siteIds: ["site-jeongeup"] },
  "2017:0": { siteIds: ["site-jeongeup"] },
  "2017:1": { siteIds: ["site-daejeon", "site-jeongeup"] },
  "2017:3": { siteIds: ["site-suncheon"] },
  "2016:0": { productIds: ["prod-bio-heavy-oil"] },
  "2015:0": { siteIds: ["site-jeongeup"] },
  "2015:1": { siteIds: ["site-seoul"] },
  "2014:0": { siteIds: ["site-daejeon"] },
  "2012:0": { siteIds: ["site-suncheon"] },
  "2011:0": { siteIds: ["site-seoul"] },
  "2011:1": { siteIds: ["site-suncheon"] },
};

export const HISTORY_EVENTS: HistoryEvent[] = HISTORY.flatMap((block) =>
  block.items.map((item, index) => {
    const key = `${block.year}:${index}`;
    const links = HISTORY_LINKS[key] ?? {};
    return {
      id: `hist-${block.year}-${String(index + 1).padStart(2, "0")}`,
      year: Number(block.year),
      month: item.month,
      text: item.text,
      siteIds: links.siteIds ?? [],
      productIds: links.productIds ?? [],
      partyIds: links.partyIds ?? [],
      publication: "public",
    };
  }),
);

export const PATENT_RECORDS: PatentRecord[] = PATENTS.map((p) => ({
  id: `patent-${p.regNo}`,
  name: { ko: p.name, en: p.name },
  applied: p.applied,
  registered: p.registered,
  appNo: p.appNo,
  regNo: p.regNo,
  image: p.image,
  publication: "public",
}));

function postsOf(board: "gonggo" | "news", rows: typeof GONGGO): PostRecord[] {
  return rows.map((p) => ({
    id: `${board}-${p.id}`,
    cmsId: p.id,
    board,
    title: p.title,
    author: p.author,
    date: p.date,
    views: p.views,
    notice: p.notice,
    body: p.body,
    publication: "public",
  }));
}

export const POST_RECORDS: PostRecord[] = [...postsOf("gonggo", GONGGO), ...postsOf("news", NEWS)];

export const ACHIEVEMENT_RECORDS: AchievementRecord[] = ACHIEVEMENTS.map((a) => {
  const year = a.year.replace(/[^0-9]/g, "") || "0";
  return {
    id: `ach-${year}`,
    period: a.year,
    items: a.items,
    publication: "public",
  };
});
