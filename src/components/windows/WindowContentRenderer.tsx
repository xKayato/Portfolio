import React, { Suspense, lazy, memo } from "react";
import type { WindowState } from "./useWindowManager";
import type { Project } from "@/data/content";
import Index from "@/pages/Index";
import { ProjectWindow } from "./ProjectWindow";
import { SocialLinkWindow } from "./SocialLinkWindow";

const About = lazy(() => import("@/pages/About"));
const Miage = lazy(() => import("@/pages/Miage"));
const Skills = lazy(() => import("@/pages/Skills"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const CV = lazy(() => import("@/pages/CV"));
const TerminalPage = lazy(() => import("@/pages/Terminal"));
const Passions = lazy(() => import("@/pages/Passions"));

interface WindowContentRendererProps {
  windowState: WindowState;
}

const PageComponents: Record<string, React.ElementType> = {
  index: Index,
  about: About,
  miage: Miage,
  skills: Skills,
  portfolio: Portfolio,
  cv: CV,
  terminal: TerminalPage,
  passions: Passions,
};

const WindowLoader = () => (
  <div className="p-8 font-mono text-xs text-muted-foreground">
    Chargement du module...
  </div>
);

export const WindowContentRenderer = memo(({ windowState }: WindowContentRendererProps) => {
  if (windowState.type === "dynamic-project" && windowState.data) {
    return <ProjectWindow project={windowState.data as Project} />;
  }

  if (windowState.type === "social-link" && windowState.data) {
    const socialData = windowState.data as { url: string; label: string };
    return (
      <SocialLinkWindow
        windowId={windowState.id}
        url={socialData.url}
        label={socialData.label}
      />
    );
  }

  const Component = PageComponents[windowState.id];
  if (!Component) {
    return (
      <div className="p-6 font-mono text-sm text-muted-foreground">
        Module introuvable : {windowState.id}
      </div>
    );
  }

  return (
    <Suspense fallback={<WindowLoader />}>
      <Component />
    </Suspense>
  );
});

WindowContentRenderer.displayName = "WindowContentRenderer";
