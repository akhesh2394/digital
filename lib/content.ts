import fs from "node:fs";
import path from "node:path";

export type Cantica = "inferno" | "purgatorio" | "paradiso";

export type CantoDoc = {
  cantica: Cantica;
  canto: number;
  title: string;
  italian: string;     // provide only text you have rights to use
  mandelbaum: string;  // placeholder by default
  longfellow: string;  // placeholder by default
  commentary: string;  // placeholder by default
  images: Array<{ src: string; caption?: string }>;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

export function listCantos(cantica: Cantica): CantoDoc[] {
  const dir = path.join(CONTENT_ROOT, "divine-comedy", cantica);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")) : [];
  const docs = files.map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as CantoDoc);
  return docs.sort((a, b) => a.canto - b.canto);
}

export function getCanto(cantica: Cantica, canto: number): CantoDoc | null {
  const file = path.join(CONTENT_ROOT, "divine-comedy", cantica, `${String(canto).padStart(2, "0")}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as CantoDoc;
}

export type PageDoc = { title: string; body: string };

export function getPage(slug: string): PageDoc | null {
  const file = path.join(CONTENT_ROOT, "pages", `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as PageDoc;
}

export function formatCantoLabel(cantica: Cantica, canto: number) {
  const cap = cantica[0].toUpperCase() + cantica.slice(1);
  return `${cap} ${canto}`;
}

export function recommendedCitation({
  author,
  title,
  url,
}: {
  author: string;
  title: string;
  url: string;
}) {
  return `${author}. “${title}.” Commentary, Digital Dante (Clone). ${url}. Accessed ${new Date().toLocaleDateString("en-US")}.`;
}
