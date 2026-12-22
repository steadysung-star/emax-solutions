import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  COMPANY,
  CONTRACTS,
  COUNTERPARTIES,
  DOCUMENTS,
  LEDGER_ACCOUNTS,
  ORG_UNITS,
  PARTIES,
  PLANT_OUTPUT,
  PRODUCTS,
  SITES,
  TRADES,
} from "./catalog.ts";
import { ACHIEVEMENT_RECORDS, HISTORY_EVENTS, PATENT_RECORDS, POST_RECORDS } from "./content.ts";
import { dumpCatalog } from "./dump.ts";

function unique(ids: string[]) {
  assert.equal(new Set(ids).size, ids.length, `duplicate ids: ${ids}`);
}

const partyIds = new Set([...PARTIES, ...COUNTERPARTIES].map((p) => p.id));
const siteIds = new Set(SITES.map((s) => s.id));
const productIds = new Set(PRODUCTS.map((p) => p.id));

describe("ssot", () => {
  it("has unique site, org, party, product ids", () => {
    unique(SITES.map((s) => s.id));
    unique(ORG_UNITS.map((u) => u.id));
    unique(ORG_UNITS.flatMap((u) => u.teams.map((t) => t.id)));
    unique(PARTIES.map((p) => p.id));
    unique(PRODUCTS.map((p) => p.id));
  });

  it("hq and seoul resolve", () => {
    const hq = SITES.find((s) => s.id === COMPANY.hqSiteId);
    const seoul = SITES.find((s) => s.id === COMPANY.seoulSiteId);
    assert.ok(hq);
    assert.equal(seoul?.tel, "02-6096-5670");
    assert.equal(hq?.address.ko.includes("곰배미길"), true);
    assert.equal(COMPANY.dartQuery, "이맥솔루션");
  });

  it("affiliates are public parties", () => {
    const chem = PARTIES.find((p) => p.id === "emac-chemical");
    const maxs = PARTIES.find((p) => p.id === "maxsaver");
    assert.equal(chem?.href?.includes("emacchemical"), true);
    assert.equal(maxs?.href?.includes("maxsaver"), true);
  });

  it("org units and plant output point at real sites and products", () => {
    for (const u of ORG_UNITS) {
      if (u.siteId) assert.ok(siteIds.has(u.siteId), u.siteId);
    }
    const outputKeys = PLANT_OUTPUT.map((r) => `${r.productId}|${r.siteId}|${r.year}`);
    unique(outputKeys);
    for (const row of PLANT_OUTPUT) {
      assert.ok(productIds.has(row.productId), row.productId);
      assert.ok(siteIds.has(row.siteId), row.siteId);
    }
  });

  it("history / patents / posts have stable unique ids and valid FKs", () => {
    unique(HISTORY_EVENTS.map((e) => e.id));
    unique(PATENT_RECORDS.map((p) => p.id));
    unique(POST_RECORDS.map((p) => p.id));
    unique(ACHIEVEMENT_RECORDS.map((a) => a.id));
    assert.ok(HISTORY_EVENTS.length >= 20);
    assert.ok(PATENT_RECORDS.length >= 20);
    assert.ok(POST_RECORDS.some((p) => p.board === "gonggo"));
    assert.ok(POST_RECORDS.some((p) => p.board === "news"));
    for (const e of HISTORY_EVENTS) {
      for (const id of e.siteIds) assert.ok(siteIds.has(id), id);
      for (const id of e.productIds) assert.ok(productIds.has(id), id);
      for (const id of e.partyIds) assert.ok(partyIds.has(id), id);
    }
  });

  it("does not invent counterparties, contracts, trades, documents, or accounts", () => {
    assert.equal(COUNTERPARTIES.length, 0);
    assert.equal(CONTRACTS.length, 0);
    assert.equal(TRADES.length, 0);
    assert.equal(DOCUMENTS.length, 0);
    assert.equal(LEDGER_ACCOUNTS.length, 0);
  });

  it("dump validates, includes content rows, and keeps sockets empty", () => {
    const d = dumpCatalog();
    assert.equal(d.schemaVersion, "1.2.0");
    assert.equal(d.sites.length, SITES.length);
    assert.equal(d.plantOutput.length, PLANT_OUTPUT.length);
    assert.equal(d.historyEvents.length, HISTORY_EVENTS.length);
    assert.equal(d.patents.length, PATENT_RECORDS.length);
    assert.equal(d.posts.length, POST_RECORDS.length);
    assert.equal(d.counterparties.length, 0);
    assert.equal(d.contracts.length, 0);
    assert.equal(d.trades.length, 0);
    assert.equal(d.documents.length, 0);
    assert.equal(d.ledgerAccounts.length, 0);
    assert.ok(d.pageBlocks.some((b) => b.id === "ceo-p2"));
    assert.ok(d.pageBlocks.some((b) => b.id === "safety-rule"));
    assert.ok(d.counts.notices > 0);
    assert.ok(d.rules.length >= 4);
    assert.ok(d.tables.some((t) => t.name === "trades" && t.socket === "empty-until-erp"));
  });
});
