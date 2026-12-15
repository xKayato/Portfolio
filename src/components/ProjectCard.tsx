import { ArrowUpRight, Eye, FileText, Play, Terminal } from "lucide-react";
import { TechButton } from "./TechButton";
import type { Project } from "@/data/content";
import { useLanguage } from "@/context/LanguageContext";
import { uiStrings } from "@/data/i18n";

interface ProjectCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard = ({ project, onOpenModal }: ProjectCardProps) => {
  const { lang } = useLanguage();
  const pt = uiStrings[lang].portfolio;
  const { title, year, context, description, tags, images, visualBadge, link, demoVideoUrl, deliverables } = project;
  const previewTags = [...tags.notions.slice(0, 4), ...tags.logiciels.slice(0, 2)].slice(0, 5);

  return (
    <article className="flex flex-col h-full rounded-md border border-border bg-surface overflow-hidden transition-colors duration-150 hover:border-primary/70">
      {/* Barre de fenêtre neutre surface-2 */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-surface-2 border-b border-border">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground truncate">
          {context}
        </span>
        <span className="font-mono text-[11px] text-primary shrink-0">{year}</span>
      </div>

      {/* Visuel ou aperçu terminal conforme à la charte */}
      <button
        type="button"
        onClick={() => onOpenModal(project)}
        className="aspect-video w-full overflow-hidden border-b border-border bg-background relative text-left group focus-visible:outline-none"
      >
        {images.length > 0 ? (
          <img
            src={images[0]}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-start justify-between p-4 bg-background">
            <div className="inline-flex items-center gap-2 text-primary">
              <Terminal className="h-5 w-5" strokeWidth={2} />
              <span className="font-mono text-[11px] uppercase tracking-wider">
                {visualBadge ?? context}
              </span>
            </div>
            <div className="w-full space-y-1.5 font-mono text-xs text-muted-foreground">
              <div className="truncate text-foreground">
                <span className="text-primary">$</span> inspect --project &quot;{title.split("—")[0].trim()}&quot;
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tags.notions.slice(0, 3).map((n) => (
                  <span key={n} className="text-[11px] text-muted-foreground">
                    [{n}]
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </button>

      {/* Contenu */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-semibold text-foreground leading-snug mb-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
          {description}
        </p>

        {/* Badges techniques radius-sm */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {previewTags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-surface-2 text-muted-foreground border border-border"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
          <TechButton
            variant="outline"
            size="sm"
            onClick={() => onOpenModal(project)}
            className="flex-1 text-xs h-8"
          >
            <Eye className="mr-1.5 h-3.5 w-3.5" strokeWidth={2} />
            {pt.details}
          </TechButton>
          {demoVideoUrl && (
            <a
              href={demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0"
              aria-label={`Voir la vidéo démo de ${title}`}
            >
              <TechButton variant="secondary" size="sm" className="text-xs h-8 px-2.5">
                <Play className="mr-1 h-3.5 w-3.5 text-primary" strokeWidth={2} />
                {pt.demo}
              </TechButton>
            </a>
          )}
          {deliverables && deliverables.url !== "#" && (
            <a
              href={deliverables.url}
              target="_blank"
              rel="noreferrer"
              className="shrink-0"
              title={deliverables.label}
              aria-label={`Ouvrir le rapport de ${title}`}
            >
              <TechButton variant="secondary" size="sm" className="text-xs h-8 px-2.5">
                <FileText className="mr-1 h-3.5 w-3.5 text-primary" strokeWidth={2} />
                {pt.report}
              </TechButton>
            </a>
          )}
          {link && link !== "#" && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="shrink-0"
              aria-label={`Ouvrir ${title} sur GitHub`}
            >
              <TechButton variant="default" size="sm" className="text-xs h-8 px-2.5">
                {pt.github}
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" strokeWidth={2} />
              </TechButton>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
