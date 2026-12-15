import { NavLink } from "react-router-dom";
import { personalInfo } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { Menu, Monitor } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useState } from "react";
import { Logo } from "./Logo";
import { useDisplayMode } from "@/context/DisplayModeContext";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings } from "@/data/i18n";
import { useIsMobile } from "@/hooks/use-mobile";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setMode } = useDisplayMode();
  const { lang } = useLanguage();
  const t = uiStrings[lang];
  const isMobile = useIsMobile();

  const navLinks = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/miage", label: t.nav.miage },
    { to: "/skills", label: t.nav.skills },
    { to: "/portfolio", label: t.nav.portfolio },
    { to: "/cv", label: t.nav.cv },
    { to: "/terminal", label: t.nav.terminal },
    { to: "/passions", label: t.nav.passions },
  ];

  return (
    <header className="bg-surface/95 backdrop-blur-sm border-b border-border sticky top-0 z-20">
      <div className="container mx-auto h-14 flex justify-between items-center gap-4">
        <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
          <Logo className="h-6" />
          <span className="font-mono text-sm font-bold text-foreground tracking-tight">
            {personalInfo.name}
          </span>
        </NavLink>

        {/* Navigation Desktop */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-sm font-mono text-xs transition-colors ${
                  isActive
                    ? "bg-primary-weak/70 text-foreground border border-primary/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2 border border-transparent"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2">
          {!isMobile && (
            <button
              type="button"
              onClick={() => setMode("windows")}
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-sm border border-border bg-surface-2 font-mono text-xs text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <Monitor className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
              <span>{t.desktop.desktopMode}</span>
            </button>
          )}

          <div className="hidden xl:flex items-center gap-1">
            {personalInfo.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.name === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                title={social.name}
                aria-label={social.name}
                className="h-8 w-8 rounded-sm border border-transparent hover:border-border hover:bg-surface-2 text-muted-foreground hover:text-primary inline-flex items-center justify-center transition-colors"
              >
                <social.icon className="h-4 w-4" strokeWidth={2} />
              </a>
            ))}
          </div>

          <LanguageToggle />
          <ThemeToggle compact />

          {/* Menu Mobile */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-8 w-8 border border-border">
                <Menu className="h-4 w-4" strokeWidth={2} />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-surface border-l border-border">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-mono text-sm">
                  <Logo className="h-6" />
                  {personalInfo.name}
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 mt-6">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-sm font-mono text-sm transition-colors ${
                        isActive
                          ? "bg-primary-weak/70 text-foreground border border-primary/50"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-border flex items-center justify-center gap-3">
                {personalInfo.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={social.name}
                    className="h-9 w-9 rounded-sm border border-border bg-surface-2 text-muted-foreground hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors"
                  >
                    <social.icon className="h-4 w-4" strokeWidth={2} />
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
