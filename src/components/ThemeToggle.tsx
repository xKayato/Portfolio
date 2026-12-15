import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export function ThemeToggle({ className, compact = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={isDark ? "Passer en mode jour" : "Passer en mode nuit"}
      aria-label={isDark ? "Passer en mode jour" : "Passer en mode nuit"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-sm border border-border bg-surface-2 text-foreground hover:border-primary hover:text-primary transition-colors",
        compact ? "h-8 w-8" : "h-8 px-2.5 text-xs font-mono",
        className
      )}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4" strokeWidth={2} />
          {!compact && <span className="hidden sm:inline">Jour</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4" strokeWidth={2} />
          {!compact && <span className="hidden sm:inline">Nuit</span>}
        </>
      )}
    </button>
  );
}
