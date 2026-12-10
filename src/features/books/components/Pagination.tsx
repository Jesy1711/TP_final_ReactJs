import { Button } from "@/shared/ui/button";


export function Pagination({
    page,
    pages,
    onPageChange,
  }: {
    page: number;
    pages: number;
    onPageChange: (nextPage: number) => void;
  }) {
    if (pages <= 1) return null;

    return (
      <nav
        aria-label="Pagination"
        className="flex items-center justify-between pt-2"
      >
        <Button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-md border px-3 py-1.5 text-sm font-medium disabled:opacity-50"
        >
          Précédente
        </Button>

        <span className="text-sm text-gray-600">
          Page {page} sur {pages}
        </span>

        <Button
          type="button"
          disabled={page >= pages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-md border px-3 py-1.5 text-sm font-medium disabled:opacity-50"
        >
          Suivante
        </Button>
      </nav>
    );
  }