// Downloads every image asset used on livininspired.com into public/images,
// keeping the original filenames, and writes a page → images manifest.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://livininspired.com";
const CDN = "https://static.showit.co/1600";
const PAGES = [
  "",
  "about",
  "contact",
  "testimonials",
  "online-yin-yoga-trainings",
  "in-person-programs",
  "200-hour-teacher-training",
  "300-hour-teacher-training",
  "infinite-circularities",
  "somatic-yin-fundamentals",
  "unwinding",
  "rewiring",
  "fascia-universe",
];

const outDir = path.join(process.cwd(), "public", "images");
await mkdir(outDir, { recursive: true });

const manifest = {};
const keys = new Set();

for (const page of PAGES) {
  const html = await fetch(`${ORIGIN}/${page}`, {
    headers: { "user-agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const found = [...html.matchAll(/"key":"([^"]+\.(?:jpe?g|png|webp|gif))"/gi)].map((m) => m[1]);
  manifest[page || "home"] = [...new Set(found)].map((k) => path.basename(k));
  found.forEach((k) => keys.add(k));
}

const exists = (p) => access(p).then(() => true, () => false);

for (const key of keys) {
  const file = path.join(outDir, path.basename(key));
  if (await exists(file)) continue;
  const res = await fetch(`${CDN}/${key}`);
  if (!res.ok) {
    console.warn(`skip ${key} (${res.status})`);
    continue;
  }
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${path.basename(key)}`);
}

await writeFile(
  path.join(process.cwd(), "scripts", "asset-manifest.json"),
  JSON.stringify(manifest, null, 2),
);
console.log(`${keys.size} assets across ${PAGES.length} pages`);
