import React, { useEffect, useState, useRef } from "react";
import { useDisplayMode } from "@/context/DisplayModeContext";
import { MonitorOff, Download, ExternalLink, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { WindowId, WINDOW_CONFIGS, useWindowManager, WindowManagerProvider } from "./useWindowManager";
import { DesktopIcon } from "./DesktopIcon";
import { Window } from "./Window";
import { WindowContentRenderer } from "./WindowContentRenderer";
import { useLocation, useNavigate } from "react-router-dom";
import { DeveloperSignature } from "./DeveloperSignature";
import StarField from "./StarField";
import { Logo } from "../Logo";
import { ThemeToggle } from "../ThemeToggle";
import { LanguageToggle } from "../LanguageToggle";
import { personalInfo } from "@/data/content";
import { getCvPdfUrl } from "@/utils/cvGenerator";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings } from "@/data/i18n";
import type { Project } from "@/data/content";

const DESKTOP_ICONS: WindowId[] = [
  "index",
  "about",
  "miage",
  "skills",
  "portfolio",
  "cv",
  "terminal",
  "passions",
  "github",
  "linkedin",
  "email",
];

const START_APPS: WindowId[] = ["index", "about", "miage", "skills", "portfolio", "cv", "terminal", "passions"];

const TaskbarClock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });

  return (
    <div
      className="px-2.5 h-8 rounded-sm border border-border bg-surface-2 flex items-center gap-2 font-mono text-xs text-foreground shrink-0 select-none"
      title={now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
    >
      <span>{time}</span>
      <span className="hidden md:inline text-muted-foreground">{date}</span>
    </div>
  );
};

export const WindowsLayout = () => {
  const { setMode } = useDisplayMode();
  const { lang } = useLanguage();
  const dt = uiStrings[lang].desktop;
  const { windows, openWindow, minimizeWindow, minimizeAllWindows } = useWindowManager();
  const navigate = useNavigate();
  const location = useLocation();
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  // Ouvrir la fenêtre correspondant à l'URL initiale une seule fois
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const pathMap: Record<string, WindowId> = {
      "/": "index",
      "/about": "about",
      "/miage": "miage",
      "/skills": "skills",
      "/portfolio": "portfolio",
      "/cv": "cv",
      "/terminal": "terminal",
      "/passions": "passions",
    };

    const initialId = pathMap[location.pathname] ?? "index";
    openWindow(initialId);
    if (location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, [location.pathname, openWindow, navigate]);

  // Désactiver le scroll global en mode bureau Windows
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Fermer le menu Démarrer en cliquant ailleurs ou via Échap
  useEffect(() => {
    if (!startMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setStartMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStartMenuOpen(false);
    };
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [startMenuOpen]);

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <div className="h-screen w-screen overflow-hidden bg-background relative font-sans">
      {/* Semis d'étoiles SVG léger conforme à la charte (modes Nuit & Jour) */}
      <StarField />

      {/* Icônes du bureau (gauche) */}
      <nav
        aria-label="Applications du bureau"
        className="absolute top-3 left-3 flex flex-col flex-wrap content-start gap-1 z-[10]"
        style={{ maxHeight: "calc(100vh - 60px)" }}
      >
        {DESKTOP_ICONS.map((id) => (
          <DesktopIcon key={id} windowId={id} />
        ))}
      </nav>

      {/* Signature centrale */}
      <DeveloperSignature />

      {/* Fenêtres ouvertes (non minimisées) */}
      {openWindows.map((w) =>
        !w.isMinimized ? (
          <Window
            key={w.id}
            id={w.id}
            title={w.title}
            fileName={w.fileName}
            isFocused={w.isFocused}
            zIndexOrder={w.zIndexOrder}
            initialX={w.initialX}
            initialY={w.initialY}
            initialWidth={w.initialWidth}
            initialHeight={w.initialHeight}
          >
            <WindowContentRenderer windowState={w} />
          </Window>
        ) : null
      )}

      {/* Menu Démarrer */}
      {startMenuOpen && (
        <div
          ref={startMenuRef}
          className="fixed bottom-12 left-2 w-72 rounded-md border border-border bg-surface z-[10050] overflow-hidden"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-surface-2 border-b border-border">
            <Logo className="h-7" />
            <div className="min-w-0">
              <p className="font-mono text-xs font-bold text-foreground truncate">
                {personalInfo.name}
              </p>
              <p className="text-[11px] text-primary truncate">M1 MIAGE · Eau d&apos;Azur</p>
            </div>
          </div>

          <div className="p-2 space-y-0.5">
            <p className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Applications
            </p>
            {START_APPS.map((id) => {
              const cfg = WINDOW_CONFIGS[id];
              const Icon = cfg.icon;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    openWindow(id);
                    setStartMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-sm text-sm text-foreground hover:bg-surface-2 hover:text-primary transition-colors text-left"
                >
                  <Icon className="h-4 w-4 text-primary shrink-0" strokeWidth={2} />
                  <span className="truncate">{cfg.title}</span>
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                    {cfg.fileName}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-2 border-t border-border bg-surface-2/50 space-y-1">
            <a
              href={getCvPdfUrl(lang)}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-sm text-xs text-foreground hover:bg-surface-2 hover:text-primary transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
              {dt.downloadCv}
              <ExternalLink className="h-3 w-3 ml-auto text-muted-foreground" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={() => {
                setStartMenuOpen(false);
                setMode("classic");
              }}
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-sm text-xs text-muted-foreground hover:bg-surface-2 hover:text-foreground transition-colors text-left"
            >
              <MonitorOff className="h-3.5 w-3.5" strokeWidth={2} />
              {dt.switchClassic}
            </button>
          </div>
        </div>
      )}

      {/* Barre des tâches Windows */}
      <footer className="fixed bottom-0 left-0 right-0 h-11 z-[10000] bg-surface border-t border-border flex items-center gap-2 px-2">
        {/* Bouton Démarrer */}
        <button
          type="button"
          onClick={() => setStartMenuOpen((prev) => !prev)}
          aria-expanded={startMenuOpen}
          className={cn(
            "h-8 px-2.5 rounded-sm border flex items-center gap-2 font-mono text-xs font-semibold transition-colors shrink-0",
            startMenuOpen
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-surface-2 text-foreground border-border hover:border-primary"
          )}
        >
          <Logo className="h-4" />
          <span className="hidden sm:inline">{dt.start}</span>
        </button>

        {/* Séparateur */}
        <div className="h-5 w-px bg-border shrink-0" />

        {/* Onglets des fenêtres ouvertes */}
        <div className="flex-grow flex items-center gap-1.5 overflow-x-auto min-w-0">
          {openWindows.map((w) => {
            const Icon = w.icon;
            const isActive = w.isFocused && !w.isMinimized;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  if (isActive) {
                    minimizeWindow(w.id);
                  } else {
                    openWindow(w.id, w.type === "dynamic-project" ? (w.data as Project) : undefined);
                  }
                }}
                className={cn(
                  "relative h-8 px-3 rounded-sm border flex items-center gap-2 text-xs font-mono shrink-0 max-w-[200px] transition-colors",
                  isActive
                    ? "bg-primary-weak/70 border-primary/60 text-foreground"
                    : "bg-surface-2/60 border-border text-muted-foreground hover:text-foreground hover:border-border",
                  w.isMinimized && "opacity-65"
                )}
              >
                <Icon className="h-3.5 w-3.5 text-primary shrink-0" strokeWidth={2} />
                <span className="truncate">{w.title}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Zone système (droite) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {openWindows.some((w) => !w.isMinimized) && (
            <button
              type="button"
              onClick={minimizeAllWindows}
              title="Afficher le bureau"
              aria-label="Afficher le bureau"
              className="h-8 w-8 rounded-sm border border-border bg-surface-2 text-muted-foreground hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors"
            >
              <Minimize2 className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          )}

          <LanguageToggle />
          <ThemeToggle compact />

          <button
            type="button"
            onClick={() => setMode("classic")}
            title={dt.switchClassic}
            className="h-8 px-2.5 rounded-sm border border-border bg-surface-2 text-xs font-mono text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-1.5 transition-colors"
          >
            <MonitorOff className="h-3.5 w-3.5" strokeWidth={2} />
            <span className="hidden lg:inline">{dt.classicMode}</span>
          </button>

          <TaskbarClock />
        </div>
      </footer>
    </div>
  );
};

export const WindowsDesktopShell = () => (
  <WindowManagerProvider>
    <WindowsLayout />
  </WindowManagerProvider>
);

export default WindowsDesktopShell;
