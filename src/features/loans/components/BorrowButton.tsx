import { Link, useLocation } from "react-router";
import { useAuthStore } from "@/features/auth";
import type { Book } from "@/features/books";
import { useBorrowBook } from "../api/mutations";
import { Button } from "@/shared/ui/button";


export function BorrowButton({ book }: { book: Book }) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const borrowMutation = useBorrowBook();

    if (!user) {
        return (
        <Link
            to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
            className="inline-block rounded-md border px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-800"
        >
            Se connecter pour emprunter
        </Link>
        );
    }

    if (book.borrowedBy !== null) {
        return (
        <Button
            type="button"
            disabled
            className="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-500 dark:bg-gray-800"
        >
            Indisponible
        </Button>
        );
    }

    return (
        <div className="space-y-2">
        <Button
            type="button"
            disabled={borrowMutation.isPending}
            onClick={() =>
            borrowMutation.mutate({ bookId: book.id, userId: user.id })
            }
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
            {borrowMutation.isPending ? "Emprunt en cours..." : "Emprunter ce livre"}
        </Button>

        {borrowMutation.isError && (
            <p role="alert" className="text-xs text-red-600">
            Impossible d'emprunter ce livre pour le moment.
            </p>
        )}
        </div>
    );
}