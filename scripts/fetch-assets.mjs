// Downloads all media of the original site into /public so the rebuild is self-hosted.
// Usage: npm run fetch-assets            (images, videos, lottie, footer graphic)
//        npm run fetch-assets -- --with-licensed-fonts   (also ITC Avant Garde – only with a valid licence)
import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = async (f) => JSON.parse(await readFile(join(root, f), "utf8"));

const jobs = Object.entries(await read("src/data/asset-sources.json"));
if (process.argv.includes("--with-licensed-fonts")) {
  jobs.push(...Object.entries(await read("src/data/licensed-fonts.json")));
}
const force = process.argv.includes("--force");

let ok = 0, skipped = 0, failed = 0;
for (const [local, remote] of jobs) {
  const target = join(root, "public", local);
  if (!force && (await access(target).then(() => true, () => false))) { skipped++; continue; }
  try {
    const res = await fetch(remote);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log(`ok       ${local}`);
    ok++;
  } catch (err) {
    console.error(`FAILED   ${local}  (${remote}): ${err.message}`);
    failed++;
  }
}
console.log(`\n${ok} downloaded, ${skipped} already present, ${failed} failed`);
process.exit(failed ? 1 : 0);
