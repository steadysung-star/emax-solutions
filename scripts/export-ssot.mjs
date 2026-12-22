import { mkdirSync, writeFileSync } from "node:fs";
import { dumpCatalog } from "../src/ssot/dump.ts";
import { SCHEMA_VERSION } from "../src/ssot/schema.ts";

const dump = dumpCatalog();
mkdirSync("public/ssot", { recursive: true });
const file = `public/ssot/emax-ssot-v${SCHEMA_VERSION}.json`;
writeFileSync(file, JSON.stringify(dump, null, 2));
console.log(file, dump.counts);
