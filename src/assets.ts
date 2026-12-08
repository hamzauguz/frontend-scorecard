import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Finds a file in `assets/`, whether running from the bundle (dist/) or from source (src/). */
export function assetPath(...parts: string[]): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [path.resolve(here, "..", "assets", ...parts), path.resolve(here, "..", "..", "assets", ...parts)];
  const found = candidates.find((c) => existsSync(c));
  if (!found) throw new Error(`Asset not found: assets/${parts.join("/")}`);
  return found;
}
