import { useState, useMemo } from "react";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { Input } from "@/components/ui/input";
import { Award, CheckCircle2, Search } from "lucide-react";
import { useIsWindowsMode } from "@/hooks/use-windows-mode";
import { cn } from "@/lib/utils";

const Skills = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>("ALL");
  const isWindowsMode = useIsWindowsMode();
  const { lang } = useLanguage();

  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].skills;

  const mainCategories = useMemo(() => {
    return Array.from(new Set(data.skills.map((s) => s.mainCategory)));
  }, [data.skills]);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.skills.filter((skill) => {
      const matchesCat =
        selectedMainCategory === "ALL" || skill.mainCategory === selectedMainCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        skill.category.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        skill.items.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedMainCategory, data.skills]);

  return (
    <div className={cn(isWindowsMode ? "p-6 md:p-8" : "container py-12 md:py-16")}>
      <div className="max-w-5xl mx-auto space-y-12">
        <section className="space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {t.certEyebrow} ({data.certifications.length})
            </p>
            <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
              {t.title}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-3xl">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.certifications.map((cert) => (
              <article
                key={cert.name}
                className="rounded-md border border-border bg-surface p-4 flex flex-col justify-between gap-3 hover:border-primary/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {cert.imageUrl ? (
                        <div className="h-14 w-14 rounded-sm border border-border bg-background p-1 shrink-0 flex items-center justify-center overflow-hidden">
                          <img
                            src={cert.imageUrl}
                            alt={cert.shortName}
                            loading="lazy"
                            className="h-full w-full object-contain rounded-[2px]"
                          />
                        </div>
                      ) : (
                        <div className="h-14 w-14 rounded-sm border border-border bg-surface-2 shrink-0 flex items-center justify-center text-primary">
                          <Award className="h-6 w-6" strokeWidth={2} />
                        </div>
                      )}
                      <div className="min-w-0 space-y-1">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-primary-weak text-foreground border border-primary/30">
                          {cert.badgeText}
                        </span>
                        <p className="font-mono text-[11px] text-primary truncate">{cert.issuer}</p>
                      </div>
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" strokeWidth={2} />
                  </div>

                  <h2 className="text-base font-semibold text-foreground leading-snug">
                    {cert.name}
                  </h2>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cert.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary mb-1">
                {t.matrixEyebrow}
              </p>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                {t.matrixTitle}
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2}
              />
              <Input
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 bg-surface border-border rounded-sm text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedMainCategory("ALL")}
              className={cn(
                "px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors",
                selectedMainCategory === "ALL"
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-surface text-muted-foreground border-border hover:border-primary hover:text-foreground"
              )}
            >
              {t.all}
            </button>
            {mainCategories.map((category) => {
              const active = selectedMainCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedMainCategory(category)}
                  className={cn(
                    "px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors",
                    active
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "bg-surface text-muted-foreground border-border hover:border-primary hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSkills.map((skill) => {
              const IconComponent = skill.icon;
              return (
                <article
                  key={skill.category}
                  className="rounded-md border border-border bg-surface p-5 flex flex-col justify-between gap-4 hover:border-primary/60 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-sm border border-border bg-surface-2 flex items-center justify-center text-primary shrink-0">
                          <IconComponent className="h-4 w-4" strokeWidth={2} />
                        </div>
                        <h3 className="text-base font-semibold text-foreground">
                          {skill.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground shrink-0">
                        {skill.mainCategory}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-surface-2 text-foreground border border-border"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {filteredSkills.length === 0 && (
            <p className="text-center font-mono text-sm text-muted-foreground py-8 border border-border rounded-md bg-surface">
              {t.empty(searchQuery)}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default Skills;
