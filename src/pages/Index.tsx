import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Monitor, MonitorOff, FileText, Award, Terminal } from "lucide-react";
import { TechButton } from "@/components/TechButton";
import { TypingEffect } from "@/components/TypingEffect";
import { useDisplayMode } from "@/context/DisplayModeContext";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useWindowsActions } from "@/hooks/use-windows-actions";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const Index = () => {
  const { setMode } = useDisplayMode();
  const { lang } = useLanguage();
  const { isWindowsMode, openWindow } = useWindowsActions();
  const isMobile = useIsMobile();

  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].index;
  const dt = uiStrings[lang].desktop;

  return (
    <div
      className={cn(
        "flex flex-col justify-center",
        isWindowsMode ? "p-6 md:p-8 min-h-full" : "container py-16 md:py-24 min-h-[calc(100vh-140px)]"
      )}
    >
      <div className="max-w-4xl mx-auto w-full space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {t.eyebrow(isWindowsMode)}
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-mono font-bold tracking-tight text-foreground">
            <TypingEffect text={data.personalInfo.name} speed={70} />
          </h1>

          <p className="text-lg sm:text-2xl font-sans font-medium text-primary">
            {data.personalInfo.title}
          </p>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl pt-1">
            {t.pitchAge(data.personalInfo.age)}
            {t.pitchPrefix}
            <strong className="text-foreground font-medium">{t.pitchBut}</strong>
            {t.pitchMid}
            <strong className="text-foreground font-medium">{t.pitchMiage}</strong>
            {t.pitchMid2}
            <strong className="text-foreground font-medium">{t.pitchCompany}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {data.personalInfo.keyStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-border bg-surface p-4 flex flex-col justify-between"
            >
              <span className="font-mono text-2xl sm:text-3xl font-bold text-primary leading-none">
                {stat.value}
              </span>
              <span className="mt-2 text-xs text-muted-foreground leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/portfolio"
            onClick={
              isWindowsMode
                ? (e) => {
                    e.preventDefault();
                    openWindow("portfolio");
                  }
                : undefined
            }
          >
            <TechButton>
              {t.ctaProjects}
              <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} />
            </TechButton>
          </Link>

          <Link
            to="/miage"
            onClick={
              isWindowsMode
                ? (e) => {
                    e.preventDefault();
                    openWindow("miage");
                  }
                : undefined
            }
          >
            <TechButton variant="outline">
              <GraduationCap className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
              {t.ctaMiage}
            </TechButton>
          </Link>

          <Link
            to="/skills"
            onClick={
              isWindowsMode
                ? (e) => {
                    e.preventDefault();
                    openWindow("skills");
                  }
                : undefined
            }
          >
            <TechButton variant="outline">
              <Award className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
              {t.ctaSkills}
            </TechButton>
          </Link>

          <Link
            to="/cv"
            onClick={
              isWindowsMode
                ? (e) => {
                    e.preventDefault();
                    openWindow("cv");
                  }
                : undefined
            }
          >
            <TechButton variant="secondary">
              <FileText className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
              {t.ctaCv}
            </TechButton>
          </Link>

          <Link
            to="/terminal"
            onClick={
              isWindowsMode
                ? (e) => {
                    e.preventDefault();
                    openWindow("terminal");
                  }
                : undefined
            }
          >
            <TechButton variant="secondary">
              <Terminal className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
              {t.ctaTerminal}
            </TechButton>
          </Link>

          {!isMobile && (
            <TechButton
              variant="ghost"
              onClick={() => setMode(isWindowsMode ? "classic" : "windows")}
              className="font-mono text-xs"
            >
              {isWindowsMode ? (
                <>
                  <MonitorOff className="mr-1.5 h-3.5 w-3.5" strokeWidth={2} />
                  {dt.classicMode}
                </>
              ) : (
                <>
                  <Monitor className="mr-1.5 h-3.5 w-3.5 text-primary" strokeWidth={2} />
                  {dt.desktopMode}
                </>
              )}
            </TechButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
