import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { bookQueries } from "../api/queries";
import { BookGrid } from "../components/BookGrid";
import { CatalogFilters } from "../components/CatalogFilters";
import { ErrorView } from "@/shared/ui/ErrorView";
import { Pagination } from "../components/Pagination";
import { Panel } from "@/shared/ui//Panel";
import { Spinner } from "@/shared/ui//Spinner";
import {
  DEFAULT_PARAMS,
  parseCatalogSearch,
  type CatalogSearch,
} from "../search";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);

  const { data, isPending, isError, error, refetch, isPlaceholderData } =
    useQuery(bookQueries.list(search));

  function changeSearch(
    changes: Partial<Record<keyof CatalogSearch, string>>,
    options?: { replace?: boolean },
  ) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "" || value === DEFAULT_PARAMS[key]) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        }
        return next;
      },
      { replace: options?.replace },
    );
  }

  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />

      {isPending && <Spinner />}

      {isError && <ErrorView error={error} onRetry={() => refetch()} />}

      {data && (
        <>
          <p className="text-sm text-gray-600">
            {data.items} {data.items > 1 ? "livres" : "livre"}
          </p>
          <div className={isPlaceholderData ? "opacity-50 transition-opacity" : ""}>
            <BookGrid books={data.data} />
          </div>
          <Pagination
            page={search.page}
            pages={data.pages}
            onPageChange={(page) => changeSearch({ page: String(page) })}
          />
        </>
      )}
    </Panel>
  );
}