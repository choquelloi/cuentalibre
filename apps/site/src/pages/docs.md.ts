import type { APIRoute } from "astro";
import { docMarkdownResponse, docPages, docSlug } from "../docs";

/** The docs index as Markdown (the other pages are in docs/[...slug].md.ts). */
export const GET: APIRoute = async ({ site }) =>
  docMarkdownResponse(
    (await docPages()).find((entry) => !docSlug(entry))!,
    site,
  );
