import { useSuspenseQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/features/auth";
import { bookQueries, useReturnBook } from "@/features/books";
import { Panel } from "@/shared/ui/Panel";
import { LoanRow } from "../components/LoanRow";

export function LoansPage() {
  const user = useCurrentUser();
  const { data: books } = useSuspenseQuery(bookQueries.borrowedBy(user.id));
  const returnBook = useReturnBook(user.id);

  return (
    <div className="mx-auto max-w-4xl p-6">
      <Panel title="Mes emprunts">
        {returnBook.isError && (
          <p role="alert" className="mb-4 text-sm text-destructive">
            Le retour a échoué : le livre est revenu dans la liste.
          </p>
        )}

        {books.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Vous n&apos;avez aucun emprunt en cours.
          </p>
        ) : (
          <ul className="divide-y">
            {books.map((book) => (
              <LoanRow
                key={book.id}
                book={book}
                isReturning={
                  returnBook.isPending && returnBook.variables === book.id
                }
                onReturn={(id) => returnBook.mutate(id)}
              />
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}