import { z } from "zod";
import { BookSchema, type Book } from "@/features/books";
import { http } from "@/shared/api/http";

export function fetchUserLoans(userId: string): Promise<Book[]> {
  return http(`/books?borrowedBy=${encodeURIComponent(userId)}`, z.array(BookSchema));
}

export function borrowBook(bookId: string, userId: string): Promise<Book> {
  const due = new Date();
  due.setDate(due.getDate() + 21);

  return http(`/books/${bookId}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({
      borrowedBy: userId,
      dueDate: due.toISOString().slice(0, 10),
    }),
  });
}

export function returnBook(bookId: string): Promise<Book> {
  return http(`/books/${bookId}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({
      borrowedBy: null,
      dueDate: null,
    }),
  });
}