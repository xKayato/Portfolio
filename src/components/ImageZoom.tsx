import { Maximize2 } from "lucide-react";
import { ZoomDialog, ZoomDialogContent, ZoomDialogTrigger } from "./ZoomDialog";
import { cn } from "@/lib/utils";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
  fileName?: string;
}

export const ImageZoom = ({ src, alt, className, fileName }: ImageZoomProps) => {
  const displayName = fileName ?? src.split("/").pop() ?? "preview.webp";

  return (
    <ZoomDialog>
      <ZoomDialogTrigger asChild>
        <div className="rounded-lg border border-border bg-surface overflow-hidden cursor-pointer group">
          {/* Barre de fenêtre neutre surface-2 conforme à la charte pour les visuels */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-surface-2 border-b border-border text-xs font-mono text-muted-foreground">
            <span className="truncate">{displayName}</span>
            <span className="inline-flex items-center gap-1 text-[11px] group-hover:text-primary transition-colors">
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">Agrandir</span>
            </span>
          </div>
          <div className="relative overflow-hidden bg-background">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className={cn("w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]", className)}
            />
          </div>
        </div>
      </ZoomDialogTrigger>
      <ZoomDialogContent className="sm:max-w-5xl p-2 border border-border bg-surface rounded-md">
        <div className="flex items-center justify-between px-2 pb-2 text-xs font-mono text-muted-foreground border-b border-border mb-2">
          <span>{displayName}</span>
          <span>Échap pour fermer</span>
        </div>
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-contain max-h-[82vh] rounded-md"
        />
      </ZoomDialogContent>
    </ZoomDialog>
  );
};
