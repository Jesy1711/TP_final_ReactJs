import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { BorrowButton } from "@/features/loans";
import { bookQueries } from "../api/queries";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";

export function BookPage() {
  const { bookId } = useParams();
  const { data } = useSuspenseQuery(bookQueries.detail(bookId ?? ""));

  return (
    <article className="mx-auto max-w-3xl space-y-4 p-6">
      <Link to="/catalogue" className="text-sm text-blue-600 hover:underline">
        ← Retour au catalogue
      </Link>

      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold">{data.title}</h1>
        <GenreBadge genre={data.genre} />
      </div>

      <p className="text-gray-600 dark:text-gray-400">
        {data.author} ({data.year}) — ISBN {data.isbn}
      </p>

      <Availability book={data} />

      <div className="pt-2">
        <BorrowButton book={data} />
      </div>
    </article>
  );
}