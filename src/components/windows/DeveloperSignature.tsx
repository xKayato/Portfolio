import { useState, useCallback } from "react";
import { TypingEffect } from "../TypingEffect";
import { Logo } from "../Logo";
import { useWindowManager } from "./useWindowManager";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { ArrowRight, Briefcase, GraduationCap, Terminal, FileText } from "lucide-react";

export const DeveloperSignature = () => {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const { openWindow } = useWindowManager();
  const { lang } = useLanguage();
  const data = getLocalizedContent(lang);
  const dt = uiStrings[lang].desktop;

  const handleNameFinish = useCallback(() => {
    setShowSubtitle(true);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pb-12 pointer-events-none select-none z-0">
      <div className="max-w-2xl flex flex-col items-center">
        <Logo className="h-14 md:h-16 mb-5 opacity-95" />

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
          M1 MIAGE · SOPHIA ANTIPOLIS · RÉGIE EAU D&apos;AZUR
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-mono font-bold tracking-tight text-foreground">
          <TypingEffect text={data.personalInfo.name} speed={75} onFinish={handleNameFinish} />
        </h1>

        <p
          className={`mt-4 text-lg sm:text-xl font-sans font-medium text-primary transition-opacity duration-300 ${
            showSubtitle ? "opacity-100" : "opacity-0"
          }`}
        >
          {data.personalInfo.title}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
          <button
            type="button"
            onClick={() => openWindow("portfolio")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary text-primary-foreground font-sans text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Briefcase className="h-4 w-4" strokeWidth={2} />
            {dt.quickProjects}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => openWindow("miage")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface border border-border text-foreground font-sans text-sm hover:border-primary hover:text-primary transition-colors"
          >
            <GraduationCap className="h-4 w-4 text-primary" strokeWidth={2} />
            {dt.quickMiage}
          </button>

          <button
            type="button"
            onClick={() => openWindow("cv")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface border border-border text-foreground font-sans text-sm hover:border-primary hover:text-primary transition-colors"
          >
            <FileText className="h-4 w-4 text-primary" strokeWidth={2} />
            CV
          </button>

          <button
            type="button"
            onClick={() => openWindow("terminal")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface border border-border text-foreground font-mono text-xs hover:border-primary hover:text-primary transition-colors"
          >
            <Terminal className="h-4 w-4 text-primary" strokeWidth={2} />
            {dt.quickTerminal}
          </button>
        </div>
      </div>
    </div>
  );
};
