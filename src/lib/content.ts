import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type ContentBlock = { type: "heading" | "text" | "image" | "link"; text?: string; level?: number; src?: string; alt?: string; href?: string };
export type ContentPage = { slug: string; title: string; description: string; lang: string; hasForm?: boolean; sections: { title: string; blocks: ContentBlock[] }[]; body?: string };
const dir = path.join(process.cwd(), "src/data/pages");
export const slugs = () => readdirSync(dir).filter((x) => x.endsWith(".json")).map((x) => x.slice(0, -5).replaceAll("__", "/")).map((x) => x === "index" ? "" : x);
export function page(slug: string): ContentPage | undefined {
  if (!slugs().includes(slug)) return;
  const file = (slug || "index").replaceAll("/", "__") + ".json";
  return JSON.parse(readFileSync(path.join(dir, file), "utf8")) as ContentPage;
}
