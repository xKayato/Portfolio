import { ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import { TechButton } from "../TechButton";
import { personalInfo } from "@/data/content";
import { WINDOW_CONFIGS, WindowId } from "./useWindowManager";

interface SocialLinkWindowProps {
  windowId: WindowId;
  url: string;
  label: string;
}

export const SocialLinkWindow = ({ windowId, url, label }: SocialLinkWindowProps) => {
  const [copied, setCopied] = useState(false);
  const config = WINDOW_CONFIGS[windowId];
  const Icon = config.icon;
  const isEmail = windowId === "email";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.universityEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencieux
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center h-full text-center">
      <div className="h-14 w-14 rounded-md border border-border bg-surface flex items-center justify-center text-primary mb-4">
        <Icon className="h-7 w-7" strokeWidth={2} />
      </div>

      <h1 className="font-mono text-xl font-bold text-foreground mb-2">
        {config.title}
      </h1>

      <p className="text-sm text-muted-foreground mb-5 max-w-xs">
        {isEmail
          ? personalInfo.universityEmail
          : `Ouvrir mon profil ${config.title} dans un nouvel onglet.`}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <a href={url} target={isEmail ? undefined : "_blank"} rel="noreferrer">
          <TechButton size="sm">
            {label}
            <ExternalLink className="ml-2 h-3.5 w-3.5" strokeWidth={2} />
          </TechButton>
        </a>

        {isEmail && (
          <TechButton variant="outline" size="sm" onClick={handleCopyEmail}>
            {copied ? (
              <>
                <Check className="mr-1.5 h-3.5 w-3.5 text-success" strokeWidth={2} />
                Copié
              </>
            ) : (
              <>
                <Copy className="mr-1.5 h-3.5 w-3.5" strokeWidth={2} />
                Copier
              </>
            )}
          </TechButton>
        )}
      </div>
    </div>
  );
};
