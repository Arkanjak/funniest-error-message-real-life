import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "ERROR 0x8007000E: Out of memory — entered kitchen, purpose not retained; fallback process: snacks.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
}

main();
