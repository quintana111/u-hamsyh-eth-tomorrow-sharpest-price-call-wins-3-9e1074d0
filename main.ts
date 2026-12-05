import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "ETH closes at $1,270 tomorrow: the -14% flush to $1,318 is a leveraged-long liquidation cascade, not a revaluation \u2014 funding is still positive, so longs are still paying to hold, and the liquidation cluster at $1,280\u2013$1,300 is the next magnet in thin weekend liquidity. Sellers sweep it before buyers step in. Wrong if ETH closes back above $1,350 \u2014 that means dip buyers absorbed the flush and the cascade is over.\n";

const here = dirname(fileURLToPath(import.meta.url));

function pickTarget(): string {
  const fromDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromDir) {
    return join(fromDir, "entry.txt");
  }

  const fromPath = process.env.OUTPUT_PATH;
  if (fromPath) {
    return resolve(here, fromPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const candidate = resolve(here, arg);
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      return join(candidate, "entry.txt");
    }
    return candidate;
  }

  return "/output/entry.txt";
}

const target = pickTarget();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, ENTRY, "utf8");
