import fs from "node:fs";
import path from "node:path";

const CONTENT = path.join(process.cwd(), "content");
const OUT = path.join(process.cwd(), "public");
fs.mkdirSync(OUT, { recursive: true });

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const docs = [];

// Pages
const pagesDir = path.join(CONTENT, "pages");
if (fs.existsSync(pagesDir)) {
  for (const f of fs.readdirSync(pagesDir).filter((x) => x.endsWith(".json"))) {
    const slug = f.replace(/\.json$/, "");
    const p = readJson(path.join(pagesDir, f));
    docs.push({
      id: `page:${slug}`,
      title: p.title ?? slug,
      href: `/${slug}`,
      body: p.body ?? "",
    });
  }
}

// Cantos
const canticas = ["inferno", "purgatorio", "paradiso"];
for (const cantica of canticas) {
  const dir = path.join(CONTENT, "divine-comedy", cantica);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const d = readJson(path.join(dir, f));
    const canto = d.canto;
    docs.push({
      id: `canto:${cantica}:${canto}`,
      title: `${cantica[0].toUpperCase() + cantica.slice(1)} ${canto}: ${d.title}`,
      href: `/dante/divine-comedy/${cantica}/${canto}`,
      body: [d.italian, d.mandelbaum, d.longfellow, d.commentary].filter(Boolean).join("\n\n"),
    });
  }
}

fs.writeFileSync(path.join(OUT, "search-index.json"), JSON.stringify({ docs }, null, 2));
console.log(`Wrote ${docs.length} docs to public/search-index.json`);
