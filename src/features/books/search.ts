import { z } from "zod";
import { GENRES, SORTS } from "./api/schemas";

export const CatalogSearchSchema = z.object({
  q: z.string().trim().catch(""),
  genre: z.enum([...GENRES, "tous"]).catch("tous"),
  sort: z.enum(SORTS).catch("title"),
  page: z.coerce.number().int().positive().catch(1),
});

export type CatalogSearch = z.infer<typeof CatalogSearchSchema>;

export function parseCatalogSearch(params: URLSearchParams): CatalogSearch {
  return CatalogSearchSchema.parse(Object.fromEntries(params));
}

const defaults = CatalogSearchSchema.parse({});

export const DEFAULT_PARAMS: Record<string, string> = {
  q: defaults.q,
  genre: defaults.genre,
  sort: defaults.sort,
  page: String(defaults.page),
};