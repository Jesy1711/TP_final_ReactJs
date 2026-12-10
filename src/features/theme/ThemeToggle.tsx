import { useEffect } from "react";
import { useThemeStore } from "./store";
import { Button } from "@/shared/ui/button";


export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <Button
      type="button"
      onClick={toggle}
      aria-label="Changer de thème"
      className="rounded-md border px-2.5 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {theme === "light" ? "Mode sombre" : "Mode clair"}
    </Button>
  );
}