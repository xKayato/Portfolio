import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { Building2, GraduationCap, MapPin, ArrowRight } from "lucide-react";
import { TechButton } from "@/components/TechButton";
import { useWindowsActions } from "@/hooks/use-windows-actions";
import { cn } from "@/lib/utils";

const Miage = () => {
  const { isWindowsMode, openWindow } = useWindowsActions();
  const { lang } = useLanguage();
  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].miage;

  const [selectedPole, setSelectedPole] = useState<string>("ALL");

  const poles = useMemo(() => {
    return Array.from(new Set(data.miageCourses.map((c) => c.pole)));
  }, [data.miageCourses]);

  const filteredCourses = useMemo(() => {
    if (selectedPole === "ALL") return data.miageCourses;
    return data.miageCourses.filter((c) => c.pole === selectedPole);
  }, [selectedPole, data.miageCourses]);

  return (
    <div className={cn(isWindowsMode ? "p-6 md:p-8" : "container py-12 md:py-16")}>
      <div className="max-w-5xl mx-auto space-y-10">
        <section className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">
            {t.eyebrow} · {data.miageInfo.period}
          </p>
          <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
            {data.miageInfo.degree} — Sophia Antipolis
          </h1>
          <p className="text-base md:text-lg text-primary font-medium">
            {data.miageInfo.fullName}
          </p>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {data.miageInfo.overview}
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-md border border-border bg-surface p-5 space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
              <GraduationCap className="h-4 w-4" strokeWidth={2} />
              <span>{t.campusLabel}</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground">
              Université Côte d&apos;Azur
            </h2>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0" strokeWidth={2} />
              Campus Sophia Antipolis (06)
            </p>
            <p className="text-sm text-muted-foreground pt-1">{t.campusDesc}</p>
          </div>

          <div className="rounded-md border border-primary/40 bg-primary-weak/40 p-5 space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
              <Building2 className="h-4 w-4" strokeWidth={2} />
              <span>{t.altLabel}</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground">Régie Eau d&apos;Azur</h2>
            <p className="text-sm text-foreground font-medium">{t.altRole}</p>
            <p className="text-sm text-muted-foreground pt-1">{t.altDesc}</p>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary mb-1">
                M1 · {data.miageCourses.length} {lang === "en" ? "COURSES" : "MATIÈRES"}
              </p>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                {t.coursesTitle}
              </h2>
            </div>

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
              <TechButton variant="outline" size="sm">
                {t.btnProjects}
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={2} />
              </TechButton>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedPole("ALL")}
              className={cn(
                "px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors",
                selectedPole === "ALL"
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-surface text-muted-foreground border-border hover:border-primary hover:text-foreground"
              )}
            >
              {t.all}
            </button>
            {poles.map((pole) => {
              const active = selectedPole === pole;
              return (
                <button
                  key={pole}
                  type="button"
                  onClick={() => setSelectedPole(pole)}
                  className={cn(
                    "px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors",
                    active
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "bg-surface text-muted-foreground border-border hover:border-primary hover:text-foreground"
                  )}
                >
                  {pole}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCourses.map((course) => {
              const Icon = course.icon;
              return (
                <article
                  key={course.title}
                  className="rounded-md border border-border bg-surface p-5 flex flex-col justify-between gap-4 hover:border-primary/60 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-sm border border-border bg-surface-2 flex items-center justify-center text-primary shrink-0">
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </div>
                      <h3 className="text-base font-semibold text-foreground leading-snug">
                        {course.title}
                      </h3>
                    </div>

                    <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                      {course.pole}
                    </p>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {course.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-surface-2 text-foreground border border-border"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Miage;
