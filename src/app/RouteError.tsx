import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";

export function RouteError() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 p-6">
        <h1 className="text-2xl font-bold">Page introuvable</h1>
        <p className="text-gray-600">{String(error.data)}</p>
        <Link
          to="/catalogue"
          className="inline-block text-sm text-blue-600 hover:underline"
        >
          Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <ErrorView error={error} />
    </div>
  );
}