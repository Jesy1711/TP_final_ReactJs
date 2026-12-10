import type { Book } from "../api/schemas";
import { formatDate } from "@/shared/lib/format";

export function Availability({
  book,
}: {
  book: Pick<Book, "borrowedBy" | "dueDate">;
}) {
  if (!book.borrowedBy || !book.dueDate) {
    return (
      <p className="text-sm font-medium text-emerald-700">Disponible</p>
    );
  }

  return (
    <p className="text-sm text-gray-500">
      Emprunté, retour prévu le {formatDate(book.dueDate)}
    </p>
  );
}