import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const entryText =
  "ETH closes at $1,270 tomorrow: the -14% flush to $1,318 is a leveraged-long liquidation cascade, not a revaluation — funding is still positive, so longs are still paying to hold, and the liquidation cluster at $1,280–$1,300 is the next magnet in thin weekend liquidity. Sellers sweep it before buyers step in. Wrong if ETH closes back above $1,350 — that means dip buyers absorbed the flush and the cascade is over.\n";

function pickTarget(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return resolve(here, envDir, "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) {
    return resolve(here, envPath);
  }
  const arg = process.argv[2];
  if (arg) {
    const resolvedArg = resolve(here, arg);
    if (resolvedArg.endsWith(".txt")) {
      return resolvedArg;
    }
    return join(resolvedArg, "entry.txt");
  }
  return "/output/entry.txt";
}

const target = pickTarget();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entryText, "utf8");
console.log(`Wrote entry to ${target}`);
