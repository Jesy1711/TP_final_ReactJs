export function Spinner({ label = "Chargement..." }: { label?: string }) {
    return (
      <p role="status" className="text-sm text-gray-500">
        {label}
      </p>
    );
  }