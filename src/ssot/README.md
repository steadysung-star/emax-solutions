# EMAX Solutions — SSOT

One catalog. The public site, a later DuckDB warehouse, and a future
계약/매출/매입 system all join on the same ids.

다른 AI·다른 프레임워크로 옮길 때 **페이지를 긁지 말고** 이 폴더와
JSON 덤프만 가져가면 된다.

## Files

| File | Role |
|---|---|
| `types.ts` | Entity shapes. `EntityId` is never renamed. |
| `catalog.ts` | Company, sites, org, parties, products, output, finance. |
| `content.ts` | History / patents / posts / achievements with FKs onto master ids. |
| `schema.ts` | Zod 4. Dump must parse or the build is lying. |
| `dump.ts` | Interchange JSON + table/FK map + empty sockets. |
| `src/data/*` | Human-editable copy (history, patents, CMS posts). Content.ts normalizes it. |

Pages import from `@/ssot`. JSX must not hard-code 주소·전화·대표·생산량.

## Join keys

```
partyId        PARTIES.id | COUNTERPARTIES.id
siteId         SITES.id
productId      PRODUCTS.id
orgUnitId      ORG_UNITS.id
contractId     CONTRACTS.id     (0 rows)
tradeId        TRADES.id        (0 rows)
documentId     DOCUMENTS.id     (0 rows)
accountId      LEDGER_ACCOUNTS.id (0 rows)
```

History events may list `siteIds` / `productIds` / `partyIds` when the
sentence actually names them. 이맥바이오·BDK·BND 같은 과거 법인은
거래처로 만들지 않았다.

## Empty sockets (intentional)

| Socket | Until |
|---|---|
| `counterparties` | 거래처 마스터 |
| `contracts` | ERP / 계약 시스템 |
| `trades` | 매출·매입 전표 |
| `documents` | 계약서·첨부 파일 저장소 |
| `ledgerAccounts` | 계정과목 |

Do **not** guess 단석, JC케미칼, 대경오앤티, HDO, SKIPC as customers.
Some are competitors. Fill only from a confirmed master.

## How another stack loads this

1. Download `emax-ssot-v1.1.0.json` from `/ssot` (noindex) or call `dumpCatalog()`.
2. Validate with `CatalogDumpSchema`.
3. Load arrays as tables. Respect `tables[].pk` / `fk` / `socket`.
4. When ERP arrives, INSERT into the empty arrays. Do not rename ids.

Auth and a hosted database stay **off** on the website. The dump is a file
so it survives a framework switch.

## Public vs internal

`publication: "public"` may render. `internal` / `unverified` must not.
Contracts and trades stay off the public site even after they exist.
