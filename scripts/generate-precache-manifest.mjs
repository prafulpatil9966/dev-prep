// Post-build step: walks the static export output and writes the list of
// every generated page into out/precache-manifest.json so the service
// worker can precache ALL questions/answers for offline reading without
// the list being hand-maintained.
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "out");

if (!existsSync(outDir)) {
  console.warn("[precache-manifest] no out/ directory found, skipping (did `next build` run?)");
  process.exit(0);
}

const routes = new Set();
const assets = new Set();

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) {
      walk(full);
      continue;
    }
    const relative = path.relative(outDir, full).split(path.sep).join("/");
    if (relative.startsWith("_next/") || relative.startsWith("icons/")) {
      assets.add("/" + relative);
    }
    if (!entry.endsWith(".html")) continue;
    const route = relative === "index.html" ? "/" : "/" + relative.replace(/\/index\.html$/, "").replace(/\.html$/, "");
    routes.add(route);
    if (relative !== "index.html") routes.add("/" + relative);
  }
}

walk(outDir);

const manifest = {
  generatedAt: new Date().toISOString(),
  routes: Array.from(routes).sort(),
  assets: Array.from(assets).sort(),
};

writeFileSync(path.join(outDir, "precache-manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`[precache-manifest] wrote ${manifest.routes.length} routes and ${manifest.assets.length} assets to out/precache-manifest.json`);
