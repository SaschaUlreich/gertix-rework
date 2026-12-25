import { existsSync } from "node:fs";
import { join } from "node:path";
import sources from "../data/asset-sources.json";
import licensedFonts from "../data/licensed-fonts.json";

const map: Record<string, string> = { ...sources, ...licensedFonts };

/** Is the file present in /public (i.e. already self-hosted)? */
export function isLocal(path: string): boolean {
  return existsSync(join(process.cwd(), "public", path));
}

/**
 * Resolves a media path. Files in /public win; as long as a file has not been
 * fetched yet (npm run fetch-assets), the original URL on gertix.studio is used.
 */
export function asset(path?: string | null): string {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  if (isLocal(path)) return path;
  return map[path] ?? path;
}
