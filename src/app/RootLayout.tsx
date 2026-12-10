import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { useAuthStore, UserMenu } from "@/features/auth";
import { ThemeToggle } from "@/features/theme";
import { Spinner } from "@/shared/ui/Spinner";
import { cn } from "@/shared/lib/utils"

export function RootLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  const user = useAuthStore((s) => s.user);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm transition-colors",
      isActive
        ? "font-semibold text-primary underline"
        : "text-muted-foreground hover:text-foreground",
  );
  return (
    <div className="min-h-screen">
      {isLoading && (
        <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-blue-600" />
      )}

      <header className="border-b dark:border-gray-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-lg font-bold">
              Médiathèque
            </Link>
            <nav className="flex gap-4">
              <NavLink to="/catalogue" className={navLinkClass}>
                Catalogue
              </NavLink>
              {user && (
                <NavLink to="/emprunts" className={navLinkClass}>
                  Mes emprunts
                </NavLink>
              )}
              {user?.role === "admin" && (
                <NavLink to="/admin" className={navLinkClass}>
                  Administration
                </NavLink>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      </header>

      <main>
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}