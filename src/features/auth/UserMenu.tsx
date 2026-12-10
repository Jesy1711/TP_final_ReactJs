import { Link } from "react-router";
import { useAuthStore } from "./store";
import { Button } from "@/shared/ui/button";

export function UserMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  if (!user) {
    return (
      <Link
        to="/login"
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        Se connecter
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="font-medium">{user.name}</span>
      <Button
        type="button"
        onClick={logout}
        className="rounded-md border px-2.5 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        Se déconnecter
      </Button>
    </div>
  );
}