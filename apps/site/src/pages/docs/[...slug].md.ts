import type { APIRoute, GetStaticPaths } from "astro";
import { docMarkdownResponse, docPages, docSlug, type DocEntry } from "../../docs";

/**
 * Each documentation page as Markdown, at its own URL plus `.md`: what «Copia para IA» copies
 * and what agents read. Two pages are served elsewhere: the docs index at /docs.md, and the
 * API index at /docs/api.md, which holds the whole API reference.
 */
export const getStaticPaths = (async () =>
  (await docPages())
    .filter((entry) => docSlug(entry) && docSlug(entry) !== "api")
    .map((entry) => ({ params: { slug: docSlug(entry) }, props: { entry } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => docMarkdownResponse((props as { entry: DocEntry }).entry, site);
