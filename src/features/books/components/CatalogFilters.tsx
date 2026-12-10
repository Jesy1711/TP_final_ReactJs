import { GENRES, GENRE_LABELS } from "../api/schemas";
  import type { CatalogSearch } from "../search";

  export function CatalogFilters({
    search,
    onChange,
  }: {
    search: CatalogSearch;
    onChange: (
      changes: Partial<Record<keyof CatalogSearch, string>>,
      options?: { replace?: boolean },
    ) => void;
  }) {
    return (
      <div className="flex flex-wrap gap-4">
        <label className="grid gap-1 text-sm">
          <span className="font-medium">Titre</span>
          <input
            type="search"
            value={search.q}
            onChange={(e) =>
              onChange({ q: e.target.value, page: "1" }, { replace: true })
            }
            placeholder="Rechercher un titre..."
            className="rounded-md border px-3 py-1.5"
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Genre</span>
          <select
            value={search.genre}
            onChange={(e) => onChange({ genre: e.target.value, page: "1" })}
            className="rounded-md border px-3 py-1.5"
          >
            <option value="tous">Tous les genres</option>
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {GENRE_LABELS[genre]}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium">Tri</span>
          <select
            value={search.sort}
            onChange={(e) => onChange({ sort: e.target.value, page: "1" })}
            className="rounded-md border px-3 py-1.5"
          >
            <option value="title">Titre (A → Z)</option>
            <option value="-year">Plus récents</option>
          </select>
        </label>
      </div>
    );
  }