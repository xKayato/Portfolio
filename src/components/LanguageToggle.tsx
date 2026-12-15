import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      title={lang === "fr" ? "Switch to English" : "Passer en français"}
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
      className={cn(
        "inline-flex items-center justify-center h-8 px-2 rounded-sm border border-border bg-surface-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors select-none",
        className
      )}
    >
      <span className={lang === "fr" ? "text-primary" : "text-muted-foreground"}>FR</span>
      <span className="mx-1 text-border">/</span>
      <span className={lang === "en" ? "text-primary" : "text-muted-foreground"}>EN</span>
    </button>
  );
}
