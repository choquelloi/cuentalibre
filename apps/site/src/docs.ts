import { getCollection, type CollectionEntry } from "astro:content";
import { docSectionIds } from "./site";

export type DocEntry = CollectionEntry<"docs">;

/** The page's path under /docs: "api/index" is /docs/api, "index" is /docs. */
export const docSlug = (entry: DocEntry) => entry.id.replace(/(^|\/)index$/, "") || undefined;
export const docHref = (entry: DocEntry) => ["/docs", docSlug(entry)].filter(Boolean).join("/");

/** Every page, by section and then by order: the reading order of the index and of prev/next. */
export async function docPages() {
  const entries = await getCollection("docs");
  const rank = (entry: DocEntry) => docSectionIds.indexOf(entry.data.section);
  return entries.sort((a, b) => rank(a) - rank(b) || a.data.order - b.data.order);
}

/**
 * Where the page is served as Markdown, for the «Copiar página» button and for agents. The API
 * index points at /docs/api.md instead: that file is the whole API reference, the index included.
 */
export const docMarkdownHref = (entry: DocEntry) => `${docHref(entry)}.md`;

/** The page's Markdown source with absolute links and without HTML comments, ready to hand to an agent. */
export const docMarkdownBody = (entry: DocEntry, origin: string) =>
  (entry.body ?? "")
    .replace(/<!--[\s\S]*?-->\n*/g, "")
    .replace(/\]\(\//g, `](${origin}/`)
    .trim();

/** The page as a Markdown file: its title, lead paragraph and URL, then its text. */
export function docMarkdownResponse(entry: DocEntry, site: URL | undefined) {
  const origin = site?.origin ?? "";
  const body = `# ${entry.data.title}\n\n${entry.data.description}\n\nPágina: ${origin}${docHref(entry)}\n\n${docMarkdownBody(entry, origin)}\n`;
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
