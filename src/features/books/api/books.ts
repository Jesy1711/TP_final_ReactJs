import { z } from "zod";
import { http } from "@/shared/api/http";
import { addDays, toIsoDate } from "@/shared/lib/format";
import type { CatalogSearch } from "../search";
import {
  BookPageSchema,
  BookSchema,
  type Book,
  type BookInput,
  type BookPage,
} from "./schemas";

const PAGE_SIZE = Number(import.meta.env.VITE_PAGE_SIZE ?? 8);

export function fetchBooks({
  q,
  genre,
  sort,
  page,
}: CatalogSearch): Promise<BookPage> {
  const params = new URLSearchParams({
    _page: String(page),
    _per_page: String(PAGE_SIZE),
    _sort: sort,
  });

  if (q) params.set("title:contains", q);
  if (genre !== "tous") params.set("genre", genre);

  return http(`/books?${params.toString()}`, BookPageSchema);
}

export function fetchBook(id: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema);
}

export function fetchBorrowedBy(userId: string): Promise<Book[]> {
  const params = new URLSearchParams({
    borrowedBy: userId,
    _sort: "dueDate",
  });
  return http(`/books?${params.toString()}`, z.array(BookSchema));
}

export function borrowBook(id: string, userId: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({
      borrowedBy: userId,
      dueDate: toIsoDate(addDays(new Date(), 21)),
    }),
  });
}

export function returnBook(id: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({
      borrowedBy: null,
      dueDate: null,
    }),
  });
}

export function createBook(input: BookInput): Promise<Book> {
  return http("/books", BookSchema, {
    method: "POST",
    body: JSON.stringify({
      ...input,
      borrowedBy: null,
      dueDate: null,
    }),
  });
}