import { Link } from "react-router-dom";
import { getLocalizedContent, uiStrings } from "@/data/i18n";
import { getCvPdfUrl } from "@/utils/cvGenerator";
import { useLanguage } from "@/context/LanguageContext";
import { TimelineItem } from "@/components/TimelineItem";
import { Download, Briefcase, GraduationCap, MapPin, ArrowRight, FileText } from "lucide-react";
import { TechButton } from "@/components/TechButton";
import { useWindowsActions } from "@/hooks/use-windows-actions";
import { cn } from "@/lib/utils";

const About = () => {
  const { isWindowsMode, openWindow } = useWindowsActions();
  const { lang } = useLanguage();
  const data = getLocalizedContent(lang);
  const t = uiStrings[lang].about;
  const pdfUrl = getCvPdfUrl(lang);

  return (
    <div className={cn(isWindowsMode ? "p-6 md:p-8" : "container py-12 md:py-16")}>
      <div className="max-w-5xl mx-auto space-y-12">
        <section id="about" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {t.eyebrow}
            </p>
            <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
              {t.title}
            </h1>
          </div>

          <div className="rounded-md border border-border bg-surface p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="md:col-span-3 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                <span>{data.personalInfo.location}</span>
              </div>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {data.about.introduction}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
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
                  <TechButton>
                    <FileText className="mr-2 h-4 w-4" strokeWidth={2} />
                    {t.btnCv}
                  </TechButton>
                </Link>

                <a href={pdfUrl} target="_blank" rel="noreferrer">
                  <TechButton variant="outline">
                    <Download className="mr-2 h-4 w-4 text-primary" strokeWidth={2} />
                    {t.btnPdf}
                  </TechButton>
                </a>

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
                  <TechButton variant="secondary">
                    {t.btnMiage}
                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} />
                  </TechButton>
                </Link>
              </div>
            </div>

            <div className="md:col-span-1 flex justify-center">
              <div className="rounded-lg border border-border bg-surface-2 overflow-hidden w-44 md:w-full">
                <div className="px-2.5 py-1 border-b border-border font-mono text-[10px] text-muted-foreground truncate">
                  thomas_deloup.jpg
                </div>
                <img
                  src={data.about.imageUrl}
                  alt="Portrait de Thomas Deloup"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-primary" strokeWidth={2} />
            <h2 className="text-xl md:text-2xl font-sans font-semibold text-foreground">
              {t.expTitle}
            </h2>
          </div>

          <div>
            {data.experience.map((item, idx) => (
              <TimelineItem
                key={item.title}
                date={item.date}
                title={item.title}
                subtitle={item.company}
                badge={item.badge}
                description={item.description}
                imageUrl={item.imageUrl}
                isEdge={idx === 0 || idx === data.experience.length - 1}
              />
            ))}
          </div>
        </section>

        <section id="education" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-primary" strokeWidth={2} />
            <h2 className="text-xl md:text-2xl font-sans font-semibold text-foreground">
              {t.eduTitle}
            </h2>
          </div>

          <div>
            {data.education.map((item, idx) => (
              <TimelineItem
                key={item.title}
                date={item.date}
                title={item.title}
                subtitle={item.institution}
                badge={item.badge}
                description={item.description}
                imageUrl={item.imageUrl}
                isEdge={idx === 0 || idx === data.education.length - 1}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
