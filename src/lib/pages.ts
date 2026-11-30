import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type Asset = { href?: string; src?: string; inline?: string };
export type PageData = {
  slug: string;
  lang: string;
  title: string;
  description: string;
  bodyClass: string;
  styles: Asset[];
  scripts: Asset[];
  body: string;
};

const DIR = path.join(process.cwd(), "src/data/pages");

export function allSlugs(): string[] {
  return readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => {
    const s = f.replace(/\.json$/, "");
    return s === "index" ? "" : s.replaceAll("__", "/");
  });
}

export function getPage(slug: string): PageData | null {
  if (!allSlugs().includes(slug)) return null; // whitelist: slug comes from the URL
  const file = (slug || "index").replaceAll("/", "__") + ".json";
  return JSON.parse(readFileSync(path.join(DIR, file), "utf8")) as PageData;
}
