import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/LanguageContext";
import { useWindowsActions } from "@/hooks/use-windows-actions";
import { getTopCvProjects } from "@/data/content";
import { getLocalizedContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface HistoryEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: "default" | "primary" | "muted" | "success" | "danger" }[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "miage",
  "certifs",
  "projects",
  "cv",
  "contact",
];

const APP_ROUTE_MAP: Record<string, { winId: string; path: string }> = {
  home: { winId: "index", path: "/" },
  about: { winId: "about", path: "/about" },
  miage: { winId: "miage", path: "/miage" },
  skills: { winId: "skills", path: "/skills" },
  projects: { winId: "portfolio", path: "/portfolio" },
  portfolio: { winId: "portfolio", path: "/portfolio" },
  cv: { winId: "cv", path: "/cv" },
  passions: { winId: "passions", path: "/passions" },
};

const TerminalPage = () => {
  const { lang, setLang } = useLanguage();
  const { setTheme } = useTheme();
  const { isWindowsMode, openWindow } = useWindowsActions();
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>(() => [
    {
      id: 1,
      lines: [
        { text: "Thomas Deloup OS v2.0 — Terminal interactif (Sophia Antipolis)", tone: "primary" },
        { text: "Tapez `help` ou cliquez sur une commande ci-dessous pour explorer le portfolio.", tone: "muted" },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const data = getLocalizedContent(lang);
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1]?.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 30)]);
    setHistoryIndex(-1);

    if (cmd === "clear" || cmd === "cls") {
      setEntries([]);
      setInput("");
      return;
    }

    let lines: HistoryEntry["lines"] = [];

    switch (cmd) {
      case "help":
        lines = [
          { text: lang === "en" ? "Available commands:" : "Commandes disponibles :", tone: "primary" },
          { text: "  whoami          — Profil & statut actuel" },
          { text: "  miage           — Matières suivies en M1 MIAGE (Sophia Antipolis)" },
          { text: "  certifs         — 6 certifications validées (TOEIC 830, CSNA, CCNA 1-3, Voltaire)" },
          { text: "  skills          — Stack technique résumée" },
          { text: "  projects        — Projets phares (MIAGE, Cyber, Open Source)" },
          { text: "  cv              — Ouvrir le CV dynamique (PDF / HTML / Markdown)" },
          { text: "  contact         — Coordonnées & liens publics" },
          { text: "  open <app>      — Ouvrir about | miage | skills | projects | cv | passions" },
          { text: "  lang <fr|en>    — Changer la langue du site" },
          { text: "  theme <dark|light> — Basculer Nuit / Jour" },
          { text: "  clear           — Effacer le terminal" },
        ];
        break;

      case "whoami":
        lines = [
          { text: `${data.personalInfo.name} — ${data.personalInfo.title}`, tone: "primary" },
          { text: data.personalInfo.subtitle },
          { text: `${data.personalInfo.location} · ${data.personalInfo.universityEmail}`, tone: "muted" },
        ];
        break;

      case "about":
        lines = [
          { text: data.about.introduction },
          { text: "→ Astuce : tapez `open about` pour la frise complète.", tone: "muted" },
        ];
        break;

      case "miage":
        lines = [
          { text: `${data.miageInfo.degree} — ${data.miageInfo.campus}`, tone: "primary" },
          { text: data.miageInfo.rhythm, tone: "success" },
          ...data.miageCourses.map((c) => ({
            text: `  • ${c.title} [${c.topics.slice(0, 3).join(", ")}]`,
          })),
        ];
        break;

      case "certifs":
      case "certifications":
        lines = [
          { text: `Certifications (${data.certifications.length}) :`, tone: "primary" },
          ...data.certifications.map((c) => ({
            text: `  [OK] ${c.cvLine} — ${c.issuer}`,
            tone: "success" as const,
          })),
        ];
        break;

      case "skills":
        lines = [
          { text: lang === "en" ? "Technical stack:" : "Compétences techniques :", tone: "primary" },
          ...data.skills.slice(0, 8).map((s) => ({
            text: `  ${s.category.padEnd(28, " ")} : ${s.items.slice(0, 5).join(", ")}`,
          })),
        ];
        break;

      case "projects":
      case "projets": {
        const ranked = getTopCvProjects(6, data.projects);
        lines = [
          { text: lang === "en" ? "Featured projects:" : "Projets phares :", tone: "primary" },
          ...ranked.map((p) => ({
            text: `  • ${p.title} (${p.year})${p.link && p.link !== "#" ? ` → ${p.link}` : ""}`,
          })),
          { text: "→ Tapez `open projects` pour tous les projets et rapports PDF.", tone: "muted" },
        ];
        break;
      }

      case "cv":
        lines = [
          { text: "Ouverture du CV dynamique (PDF / HTML / Markdown)...", tone: "success" },
          { text: `Lien PDF direct : ${lang === "en" ? data.personalInfo.cvUrlEn : data.personalInfo.cvUrl}`, tone: "muted" },
        ];
        if (isWindowsMode) openWindow("cv");
        else navigate("/cv");
        break;

      case "contact":
        lines = [
          { text: `Email     : ${data.personalInfo.universityEmail}`, tone: "primary" },
          { text: `GitHub    : https://github.com/xKayato/` },
          { text: `LinkedIn  : https://www.linkedin.com/in/thomasdeloup/` },
          { text: `Portfolio : ${data.personalInfo.portfolioUrl}` },
        ];
        break;

      case "open": {
        const target = arg ? APP_ROUTE_MAP[arg] : undefined;
        if (!target) {
          lines = [
            {
              text: "Usage : open <home|about|miage|skills|projects|cv|passions>",
              tone: "danger",
            },
          ];
        } else {
          lines = [{ text: `Ouverture de ${arg}...`, tone: "success" }];
          if (isWindowsMode) openWindow(target.winId);
          else navigate(target.path);
        }
        break;
      }

      case "lang":
        if (arg === "fr" || arg === "en") {
          setLang(arg);
          lines = [
            {
              text: arg === "en" ? "Language switched to English (EN)." : "Langue basculée en français (FR).",
              tone: "success",
            },
          ];
        } else {
          lines = [{ text: "Usage : lang fr | lang en", tone: "danger" }];
        }
        break;

      case "theme":
        if (arg === "dark" || arg === "light") {
          setTheme(arg);
          lines = [
            {
              text: arg === "dark" ? "Mode Nuit activé (#09090B)." : "Mode Jour activé (#F8FAFC).",
              tone: "success",
            },
          ];
        } else {
          lines = [{ text: "Usage : theme dark | theme light", tone: "danger" }];
        }
        break;

      default:
        lines = [
          { text: `Commande inconnue : "${cmd}". Tapez \`help\` pour la liste.`, tone: "danger" },
        ];
    }

    setEntries((prev) => [
      ...prev,
      { id: nextIdRef.current++, command: trimmed, lines },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = QUICK_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col font-mono text-xs sm:text-sm",
        isWindowsMode ? "h-full bg-[#09090B] text-[#F8FAFC]" : "container py-10 max-w-4xl"
      )}
      onClick={() => inputRef.current?.focus()}
    >
      <div
        className={cn(
          "flex flex-col flex-grow overflow-hidden bg-[#09090B] text-[#F8FAFC]",
          !isWindowsMode && "rounded-md border border-border min-h-[70vh]"
        )}
      >
        {/* Barre de commandes rapides cliquables */}
        <div className="px-4 py-2.5 bg-[#1C1C22] border-b border-[#2E2E36] flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-[#94A3B8] mr-1">commandes :</span>
          {QUICK_COMMANDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(c);
              }}
              className="px-2 py-0.5 rounded-sm bg-[#27272F] border border-[#2E2E36] text-[11px] text-[#66CCFF] hover:border-[#66CCFF] transition-colors"
            >
              {c}
            </button>
          ))}
        </div>

        {/* Sortie du terminal */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="flex items-center gap-2">
                  <span className="text-[#66CCFF] shrink-0">thomas@miage-sophia:~$</span>
                  <span className="text-[#F8FAFC]">{entry.command}</span>
                </div>
              )}
              {entry.lines.map((line, idx) => (
                <p
                  key={idx}
                  className={cn(
                    "whitespace-pre-wrap break-words leading-relaxed",
                    line.tone === "primary" && "text-[#66CCFF] font-semibold",
                    line.tone === "muted" && "text-[#94A3B8]",
                    line.tone === "success" && "text-[#4ADE80]",
                    line.tone === "danger" && "text-[#F87171]",
                    (!line.tone || line.tone === "default") && "text-[#F8FAFC]"
                  )}
                >
                  {line.text}
                </p>
              ))}
            </div>
          ))}

          {/* Ligne de saisie */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-[#66CCFF] shrink-0">thomas@miage-sophia:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              aria-label="Commande terminal"
              placeholder="help"
              className="flex-grow bg-transparent text-[#F8FAFC] placeholder:text-[#475569] focus:outline-none focus-visible:ring-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalPage;
