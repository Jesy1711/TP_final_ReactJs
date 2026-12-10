import { Button } from "@/shared/ui/button";


export function ErrorView({
    error,
    onRetry,
  }: {
    error: unknown;
    onRetry?: () => void;
  }) {
    const message =
      error instanceof Error ? error.message : "Une erreur est survenue.";

    return (
      <div
        role="alert"
        className="grid gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-900"
      >
        <p className="text-sm font-medium">{message}</p>
        {onRetry && (
          <Button
            type="button"
            onClick={onRetry}
            className="w-fit rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-900 hover:bg-red-100"
          >
            Réessayer
          </Button>
        )}
      </div>
    );
  }