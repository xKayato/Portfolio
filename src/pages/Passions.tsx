import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { useIsWindowsMode } from "@/hooks/use-windows-mode";

const Passions = () => {
  const isWindowsMode = useIsWindowsMode();
  const { lang } = useLanguage();
  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].passions;

  return (
    <div className={cn(isWindowsMode ? "p-6 md:p-8" : "container py-12 md:py-16")}>
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">
            {t.eyebrow}
          </p>
          <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
            {t.title}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {data.passions.map((passion, index) => {
            const Icon = passion.icon;
            const isImageLeft = index % 2 === 0;

            return (
              <article
                key={passion.title}
                className="rounded-md border border-border bg-surface p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
              >
                <div className={cn(isImageLeft ? "md:order-1" : "md:order-2")}>
                  {passion.imageUrl && (
                    <div className="rounded-lg border border-border bg-surface-2 overflow-hidden">
                      <div className="px-3 py-1.5 border-b border-border font-mono text-[11px] text-muted-foreground truncate">
                        {passion.imageUrl.split("/").pop()}
                      </div>
                      <img
                        src={passion.imageUrl}
                        alt={passion.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-video object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className={cn("space-y-3", isImageLeft ? "md:order-2" : "md:order-1")}>
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                    <span>0{index + 1}</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-foreground">
                    {passion.title}
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {passion.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Passions;
