import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const TEXT =
  "Uranus is now 'The Rotten Egg' — its clouds reek of hydrogen sulfide, so the whole planet smells like a fridge left shut since 1781.";

const out =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const target = `${out}/entry.txt`;
writeFileSync(target, TEXT, "utf8");
chmodSync(target, 0o644);
// Entry: one line, 132 characters, written to /output/entry.txt.
