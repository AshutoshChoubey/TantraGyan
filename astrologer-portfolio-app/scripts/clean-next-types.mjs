import { rmSync } from "node:fs";
import { resolve } from "node:path";

for (const directory of [".next/dev", "dist/dev"]) {
  rmSync(resolve(process.cwd(), directory), { recursive: true, force: true });
}
