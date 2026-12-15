import { cn } from "@/lib/utils";

interface TimelineItemProps {
  date: string;
  title: string;
  subtitle: string;
  badge?: string;
  description: string;
  imageUrl?: string;
  isEdge?: boolean; // Points pleins au début et à la fin, creux entre les deux (charte)
}

export const TimelineItem = ({
  date,
  title,
  subtitle,
  badge,
  description,
  imageUrl,
  isEdge = false,
}: TimelineItemProps) => {
  return (
    <div className="relative pl-8 pb-8 last:pb-0 group">
      {/* Ligne verticale 1px */}
      <div className="absolute left-[5px] top-2 bottom-0 w-px bg-border group-last:hidden" />

      {/* Point de frise : plein aux extrémités, creux au milieu */}
      <div
        className={cn(
          "absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-primary",
          isEdge ? "bg-primary" : "bg-background"
        )}
      />

      {/* Carte surface avec bordure 1px line */}
      <div className="rounded-md border border-border bg-surface p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <time className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            {date}
          </time>
          {badge && (
            <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-primary-weak text-foreground border border-primary/30">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg md:text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-primary font-medium mb-4">{subtitle}</p>

        <div className={cn("grid gap-5", imageUrl ? "md:grid-cols-3 items-start" : "grid-cols-1")}>
          <p
            className={cn(
              "text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line",
              imageUrl && "md:col-span-2"
            )}
          >
            {description}
          </p>

          {imageUrl && (
            <div className="rounded-lg border border-border bg-surface-2 overflow-hidden">
              <div className="px-2.5 py-1 border-b border-border text-[11px] font-mono text-muted-foreground truncate">
                {imageUrl.split("/").pop()}
              </div>
              <img
                src={imageUrl}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
