import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import { bookQueries } from "../api/queries";
import type { Book } from "../api/schemas";
import { Availability } from "./Availability";
import { GenreBadge } from "./GenreBadge";
import { Button } from "@/shared/ui/button";


export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();

  function prefetchBook() {
    void queryClient.prefetchQuery(bookQueries.detail(book.id));
  }

  return (
    <article className="grid gap-2 rounded-xl border p-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold">{book.title}</h2>
        <GenreBadge genre={book.genre} />
      </div>
      <p className="text-sm text-gray-600">{book.author}</p>
      <Availability book={book} />

      <div className="flex items-center justify-between pt-1">
        <Button
          type="button"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((prev) => !prev)}
          className="text-xs font-medium text-blue-600 hover:underline"
        >
          {showDetails ? "Moins d'infos" : "Plus d'infos"}
        </Button>

        <Link
          to={`/catalogue/${book.id}`}
          onMouseEnter={prefetchBook}
          onFocus={prefetchBook}
          className="text-xs font-medium text-gray-900 hover:underline"
        >
          Voir la fiche
        </Link>
      </div>

      {showDetails && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t pt-2 text-xs text-gray-600">
          <dt className="font-medium">Année :</dt>
          <dd>{book.year}</dd>
          <dt className="font-medium">ISBN :</dt>
          <dd className="font-mono">{book.isbn}</dd>
        </dl>
      )}
    </article>
  );
}