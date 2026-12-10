import { Link } from "react-router";
import { GenreBadge, type Book } from "@/features/books";
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

interface LoanRowProps {
  book: Book;
  isReturning: boolean;
  onReturn: (bookId: string) => void;
}

export function LoanRow({ book, isReturning, onReturn }: LoanRowProps) {
  const isOverdue = book.dueDate ? daysUntil(book.dueDate) < 0 : false;

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 py-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Link
            to={`/catalogue/${book.id}`}
            className="font-medium hover:underline"
          >
            {book.title}
          </Link>
          <GenreBadge genre={book.genre} />
        </div>

        {book.dueDate && (
          <p
            className={cn(
              "text-xs",
              isOverdue
                ? "font-medium text-destructive"
                : "text-muted-foreground",
            )}
          >
            {isOverdue
              ? `En retard : ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})`
              : `À rendre ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})`}
          </p>
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isReturning}
        onClick={() => onReturn(book.id)}
      >
        Rendre
      </Button>
    </li>
  );
}