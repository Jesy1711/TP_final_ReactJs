import { readFileSync } from "node:fs";
import { z } from "zod";
import { BookSchema } from "../src/features/books/api/schemas.ts";

const filePath = process.argv[2] ?? "db.json";
const raw = JSON.parse(readFileSync(filePath, "utf8")) as { books?: unknown[] };
const books = raw.books ?? [];

let validCount = 0;
let invalidCount = 0;

for (const [index, book] of books.entries()) {
  const result = BookSchema.safeParse(book);
  if (result.success) {
    validCount++;
  } else {
    invalidCount++;
    console.error(`Livre #${index + 1} invalide :`);
    console.error(z.prettifyError(result.error));
  }
}

console.log(
  `\nRésultat (${filePath}) : ${validCount} valides, ${invalidCount} refusés.`,
);