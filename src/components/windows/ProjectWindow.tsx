import { ArrowUpRight, CheckCircle2, FileText, Play } from "lucide-react";
import { ImageZoom } from "../ImageZoom";
import { TechButton } from "../TechButton";
import type { Project } from "@/data/content";

interface ProjectWindowProps {
  project: Project;
}

const TagBlock = ({ title, tags }: { title: string; tags: string[] }) => {
  if (tags.length === 0) return null;
  return (
    <div className="mb-5 last:mb-0">
      <h3 className="font-mono text-xs uppercase tracking-wider text-primary mb-2">
        {title}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-0.5 rounded-sm bg-surface text-foreground border border-border"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export const ProjectWindow = ({ project }: ProjectWindowProps) => {
  const { title, year, context, detailedDescription, highlights, images, link, demoVideoUrl, tags, deliverables } = project;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 min-h-full">
      <div className="lg:col-span-3 p-5 md:p-6 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-primary mb-1.5">
            {context} · {year}
          </p>
          <h1 className="font-mono text-2xl md:text-3xl font-bold text-foreground">
            {title}
          </h1>
        </div>

        {images.length > 0 && (
          <div className={images.length > 1 ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-4"}>
            {images.map((image, idx) => (
              <ImageZoom
                key={image}
                src={image}
                alt={`${title} - aperçu ${idx + 1}`}
                className="aspect-video max-h-[320px]"
              />
            ))}
          </div>
        )}

        <p className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
          {detailedDescription}
        </p>

        {highlights && highlights.length > 0 && (
          <div className="rounded-md border border-border bg-surface p-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary mb-3">
              Points clés
            </h2>
            <ul className="space-y-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(link && link !== "#") || demoVideoUrl || deliverables ? (
          <div className="flex flex-wrap gap-3 pt-2">
            {link && link !== "#" && (
              <a href={link} target="_blank" rel="noreferrer">
                <TechButton>
                  Voir sur GitHub
                  <ArrowUpRight className="ml-2 h-4 w-4" strokeWidth={2} />
                </TechButton>
              </a>
            )}
            {demoVideoUrl && (
              <a href={demoVideoUrl} target="_blank" rel="noreferrer">
                <TechButton variant="outline">
                  <Play className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
                  Voir la démo vidéo (YouTube)
                </TechButton>
              </a>
            )}
            {deliverables && deliverables.url !== "#" && (
              <a href={deliverables.url} target="_blank" rel="noreferrer">
                <TechButton variant="outline">
                  <FileText className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
                  {deliverables.label}
                </TechButton>
              </a>
            )}
          </div>
        ) : null}
      </div>

      <aside className="lg:col-span-1 bg-surface-2 p-5 border-t lg:border-t-0 lg:border-l border-border">
        <TagBlock title="Catégories" tags={tags.categories} />
        <TagBlock title="Notions" tags={tags.notions} />
        <TagBlock title="Outils & Stack" tags={tags.logiciels} />
      </aside>
    </div>
  );
};
