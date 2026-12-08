// DustBunnyCoin — one-line memecoin pitch generator.
// The coin is backed by household lint, which is to say it is backed by
// the only asset class that has never once left the building.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Everything about the coin lives in one place so the pitch and the
// name can be checked together before anything hits disk.
const coin = {
  name: "DustBunnyCoin",
  pitch:
    "backed one-to-one by the lint under your couch, the only reserve that never leaves the house.",
  separator: " — ",
  outDir: "/output",
  outFile: "entry.txt",
  minChars: 1,
  maxChars: 160,
};

function composeEntry(cfg: typeof coin): string {
  return `${cfg.name}${cfg.separator}${cfg.pitch}`;
}

// Refuse to write anything that would trip the competition's length gate.
function validate(text: string, cfg: typeof coin): void {
  const trimmed = text.trim();
  if (trimmed.length < cfg.minChars || trimmed.length > cfg.maxChars) {
    throw new Error(
      `entry must be ${cfg.minChars}–${cfg.maxChars} chars, got ${trimmed.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

async function main(): Promise<void> {
  const entry = composeEntry(coin);
  validate(entry, coin);
  await mkdir(coin.outDir, { recursive: true });
  await writeFile(join(coin.outDir, coin.outFile), entry, "utf8");
  console.log(`wrote ${entry.length} chars to ${coin.outDir}/${coin.outFile}`);
}

await main();
