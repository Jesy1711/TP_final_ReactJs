import { z } from "zod";
import { BookSchema } from "@/features/books";

export const LoanSchema = z.object({
  id: z.string(),
  bookId: z.string(),
  userId: z.string(),
  borrowedAt: z.string(),
  dueAt: z.string(),
  returnedAt: z.string().nullable(),
});

export const LoanWithBookSchema = LoanSchema.extend({
  book: BookSchema.optional(),
});

export type Loan = z.infer<typeof LoanSchema>;
export type LoanWithBook = z.infer<typeof LoanWithBookSchema>;