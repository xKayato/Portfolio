import { useState, useMemo } from "react";
import type { Project } from "@/data/content";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWindowsActions } from "@/hooks/use-windows-actions";

const FILTER_CATEGORIES = [
  "ALL",
  "MIAGE M1",
  "BUT3",
  "Développement",
  "Cybersécurité",
  "Réseaux",
  "Cloud & Systèmes",
];

const Portfolio = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { isWindowsMode, openWindow } = useWindowsActions();
  const { lang } = useLanguage();
  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].portfolio;

  const handleOpenProject = (project: Project) => {
    if (isWindowsMode) {
      openWindow(project.title, project);
    } else {
      setSelectedProject(project);
    }
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "ALL" ||
        project.tags.categories.includes(selectedCategory);
      if (!matchesCategory) return false;

      if (!q) return true;
      const allTags = [
        ...project.tags.categories,
        ...project.tags.notions,
        ...project.tags.logiciels,
      ]
        .join(" ")
        .toLowerCase();

      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.context.toLowerCase().includes(q) ||
        allTags.includes(q)
      );
    });
  }, [searchQuery, selectedCategory, data.projects]);

  return (
    <>
      <div className={cn(isWindowsMode ? "p-6 md:p-8" : "container py-12 md:py-16")}>
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                {filteredProjects.length} / {data.projects.length}{" "}
                {lang === "en" ? "PROJECTS" : "PROJETS"}
              </p>
              <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
                {t.title}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                {t.subtitle}
              </p>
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
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors",
                    active
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "bg-surface text-muted-foreground border-border hover:border-primary hover:text-foreground"
                  )}
                >
                  {category === "ALL" ? t.all : category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpenModal={handleOpenProject}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="text-center font-mono text-sm text-muted-foreground py-10 border border-border rounded-md bg-surface">
              {t.empty}
            </p>
          )}
        </div>
      </div>

      {!isWindowsMode && (
        <ProjectModal
          isOpen={!!selectedProject}
          onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </>
  );
};

export default Portfolio;
