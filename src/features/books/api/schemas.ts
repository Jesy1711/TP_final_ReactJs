import { z } from "zod";
export const SORTS = ["title", "-year"] as const;
export type Sort = (typeof SORTS)[number];

export const GENRES = [
  "roman",
  "policier",
  "sf",
  "fantasy",
  "bd",
  "jeunesse",
  "essai",
] as const;

export type Genre = (typeof GENRES)[number];

export const GENRE_LABELS = {
  roman: "Roman",
  policier: "Policier",
  sf: "Science-fiction",
  fantasy: "Fantasy",
  bd: "Bande dessinée",
  jeunesse: "Jeunesse",
  essai: "Essai",
} satisfies Record<Genre, string>;

export function isValidIsbn13(isbn: string): boolean {
  if (!/^\d{13}$/.test(isbn)) return false;

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = Number(isbn[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }

  const expectedCheckDigit = (10 - (sum % 10)) % 10;
  return Number(isbn[12]) === expectedCheckDigit;
}

const currentYear = new Date().getFullYear();

export const BookInputSchema = z.object({
  isbn: z
    .string()
    .trim()
    .regex(/^\d{13}$/, "L'ISBN compte 13 chiffres")
    .refine(isValidIsbn13, "Clé de contrôle invalide"),
  title: z.string().trim().min(1, "Titre obligatoire"),
  author: z.string().trim().min(1, "Auteur obligatoire"),
  genre: z.enum(GENRES, "Genre inconnu"),
  year: z
    .number("Année obligatoire")
    .int("L'année doit être un entier")
    .min(1450, "L'année doit être supérieure ou égale à 1450")
    .max(currentYear, `L'année ne peut pas dépasser ${currentYear}`),
});

export const BookSchema = BookInputSchema.extend({
  id: z.string(),
  borrowedBy: z.string().nullable(),
  dueDate: z.iso.date().nullable(),
});

export type BookInput = z.infer<typeof BookInputSchema>;
export type Book = z.infer<typeof BookSchema>;
export const BookPageSchema = z.object({
  data: z.array(BookSchema),
  items: z.number(),
  pages: z.number(),
});

export type BookPage = z.infer<typeof BookPageSchema>;