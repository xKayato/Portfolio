import { personalInfo } from "@/data/content";
import { ArrowUp } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo className="h-7" />
            <div>
              <p className="font-mono text-sm font-bold text-foreground">
                {personalInfo.name}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                M1 MIAGE Sophia Antipolis · Alternant Régie Eau d&apos;Azur
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${personalInfo.universityEmail}`}
              className="font-mono text-xs text-primary hover:underline"
            >
              {personalInfo.universityEmail}
            </a>

            <div className="flex items-center gap-2">
              {personalInfo.socials
                .filter((s) => s.name !== "Email")
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="h-8 w-8 rounded-sm border border-border bg-surface-2 text-muted-foreground hover:text-primary hover:border-primary inline-flex items-center justify-center transition-colors"
                  >
                    <social.icon className="h-4 w-4" strokeWidth={2} />
                  </a>
                ))}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Remonter en haut de page"
                title="Remonter"
                className="h-8 w-8 rounded-sm border border-border bg-surface-2 text-foreground hover:border-primary hover:text-primary inline-flex items-center justify-center transition-colors"
              >
                <ArrowUp className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
