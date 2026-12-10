import { Navigate, Outlet, useLocation } from "react-router";
import type { User } from "./api";
import { useAuthStore } from "./store";

export function RequireAuth({ role }: { role?: User["role"] }) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();

  if (!user) {
    const requestedPath = `${location.pathname}${location.search}`;
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(requestedPath)}`}
        replace
      />
    );
  }

  if (role && user.role !== role) {
    return <Navigate to="/catalogue" replace />;
  }

  return <Outlet />;
}