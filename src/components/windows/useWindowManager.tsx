import React, { useState, useCallback, useMemo, useContext, useRef } from "react";
import {
  Home,
  User,
  Code,
  Briefcase,
  Heart,
  FileText,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Terminal,
} from "lucide-react";
import type { Project } from "@/data/content";

export type WindowId =
  | "index"
  | "about"
  | "miage"
  | "skills"
  | "portfolio"
  | "cv"
  | "terminal"
  | "passions"
  | "github"
  | "linkedin"
  | "email"
  | string;

export interface WindowState {
  id: WindowId;
  title: string;
  fileName: string;
  icon: React.ElementType;
  isMinimized: boolean;
  isFocused: boolean;
  isOpen: boolean;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
  type: "static" | "dynamic-project" | "social-link";
  data?: Project | { url: string; label: string };
  zIndexOrder: number;
}

export const WINDOW_CONFIGS: Record<
  string,
  Pick<WindowState, "id" | "title" | "fileName" | "icon" | "type">
> = {
  index: { id: "index", title: "Bienvenue", fileName: "welcome.md", icon: Home, type: "static" },
  about: { id: "about", title: "À Propos", fileName: "parcours.md", icon: User, type: "static" },
  miage: { id: "miage", title: "MIAGE M1", fileName: "m1-miage-sophia.md", icon: GraduationCap, type: "static" },
  skills: { id: "skills", title: "Compétences & Certifs", fileName: "skills-certifs.json", icon: Code, type: "static" },
  portfolio: { id: "portfolio", title: "Projets", fileName: "projets/", icon: Briefcase, type: "static" },
  cv: { id: "cv", title: "Mon CV", fileName: "cv-thomas-deloup.pdf", icon: FileText, type: "static" },
  terminal: { id: "terminal", title: "Terminal", fileName: "terminal.sh", icon: Terminal, type: "static" },
  passions: { id: "passions", title: "Passions", fileName: "passions.md", icon: Heart, type: "static" },
  github: { id: "github", title: "GitHub", fileName: "github.lnk", icon: Github, type: "social-link" },
  linkedin: { id: "linkedin", title: "LinkedIn", fileName: "linkedin.lnk", icon: Linkedin, type: "social-link" },
  email: { id: "email", title: "Contact", fileName: "contact.mail", icon: Mail, type: "social-link" },
};

interface WindowManagerContextType {
  windows: WindowState[];
  openWindow: (id: WindowId, data?: Project) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  minimizeAllWindows: () => void;
  focusWindow: (id: WindowId) => void;
  updateWindowPosition: (id: WindowId, x: number, y: number) => void;
  updateWindowSize: (id: WindowId, width: number, height: number) => void;
  getWindowScroll: (id: WindowId) => number;
  setWindowScroll: (id: WindowId, scrollPosition: number) => void;
  resetWindowPosition: (id: WindowId) => void;
}

const WindowManagerContext = React.createContext<WindowManagerContextType | undefined>(undefined);

let globalZIndexCounter = 100;
let projectCount = 0;

const TASKBAR_HEIGHT = 44;

const computeBounds = (preferredW: number, preferredH: number, offsetIndex: number) => {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1366;
  const vh = typeof window !== "undefined" ? window.innerHeight - TASKBAR_HEIGHT : 720;

  const width = Math.min(preferredW, Math.max(360, vw - 160));
  const height = Math.min(preferredH, Math.max(320, vh - 48));

  const baseLeft = Math.max(132, Math.floor((vw - width) / 2));
  const baseTop = Math.max(20, Math.floor((vh - height) / 2));
  const cascade = (offsetIndex % 5) * 24;

  const x = Math.min(Math.max(120, baseLeft + cascade - 36), Math.max(120, vw - width - 16));
  const y = Math.min(Math.max(16, baseTop + cascade - 24), Math.max(16, vh - height - 16));

  return { x, y, w: width, h: height };
};

const STATIC_SIZES: Record<string, { w: number; h: number; idx: number }> = {
  index: { w: 860, h: 600, idx: 0 },
  about: { w: 940, h: 660, idx: 1 },
  miage: { w: 960, h: 660, idx: 2 },
  skills: { w: 980, h: 680, idx: 3 },
  portfolio: { w: 1020, h: 690, idx: 4 },
  cv: { w: 980, h: 700, idx: 2 },
  terminal: { w: 760, h: 500, idx: 3 },
  passions: { w: 860, h: 600, idx: 1 },
  github: { w: 420, h: 320, idx: 2 },
  linkedin: { w: 420, h: 320, idx: 3 },
  email: { w: 440, h: 340, idx: 4 },
};

const createInitialWindows = (): WindowState[] =>
  Object.values(WINDOW_CONFIGS).map((config) => {
    const spec = STATIC_SIZES[config.id] ?? { w: 880, h: 620, idx: 0 };
    const bounds = computeBounds(spec.w, spec.h, spec.idx);

    let data: WindowState["data"] = undefined;
    if (config.id === "github") {
      data = { url: "https://github.com/xKayato/", label: "Ouvrir GitHub" };
    } else if (config.id === "linkedin") {
      data = { url: "https://www.linkedin.com/in/thomasdeloup/", label: "Ouvrir LinkedIn" };
    } else if (config.id === "email") {
      data = { url: "mailto:thomas.deloup@etu.univ-cotedazur.fr", label: "Envoyer un email" };
    }

    return {
      ...config,
      isMinimized: false,
      isFocused: false,
      isOpen: false,
      initialX: bounds.x,
      initialY: bounds.y,
      initialWidth: bounds.w,
      initialHeight: bounds.h,
      data,
      zIndexOrder: globalZIndexCounter++,
    };
  });

export const WindowManagerProvider = ({ children }: { children: React.ReactNode }) => {
  const [windows, setWindows] = useState<WindowState[]>(() => createInitialWindows());
  // Ref mutable pour les positions de scroll : zéro re-render React lors du défilement
  const scrollPositionsRef = useRef<Record<string, number>>({});

  const getWindowScroll = useCallback((id: WindowId) => {
    return scrollPositionsRef.current[id] ?? 0;
  }, []);

  const setWindowScroll = useCallback((id: WindowId, scrollPosition: number) => {
    scrollPositionsRef.current[id] = scrollPosition;
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      if (target && target.isFocused && !target.isMinimized) {
        return prev;
      }
      globalZIndexCounter += 1;
      const nextZ = globalZIndexCounter;
      return prev.map((w) =>
        w.id === id
          ? { ...w, isFocused: true, isMinimized: false, zIndexOrder: nextZ }
          : w.isFocused
            ? { ...w, isFocused: false }
            : w
      );
    });
  }, []);

  const openWindow = useCallback((id: WindowId, data?: Project) => {
    setWindows((prev) => {
      globalZIndexCounter += 1;
      const nextZ = globalZIndexCounter;

      if (data) {
        // Si ce projet est déjà ouvert, le mettre simplement au premier plan
        const existingProject = prev.find(
          (w) => w.type === "dynamic-project" && w.title === data.title
        );
        if (existingProject) {
          return prev.map((w) =>
            w.id === existingProject.id
              ? { ...w, isOpen: true, isMinimized: false, isFocused: true, zIndexOrder: nextZ }
              : { ...w, isFocused: false }
          );
        }

        projectCount += 1;
        const targetId = `project-${projectCount}-${data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        const bounds = computeBounds(940, 660, projectCount);

        const newWindow: WindowState = {
          id: targetId,
          title: data.title,
          fileName: `${data.context.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`,
          icon: FileText,
          isMinimized: false,
          isFocused: true,
          isOpen: true,
          initialX: bounds.x,
          initialY: bounds.y,
          initialWidth: bounds.w,
          initialHeight: bounds.h,
          type: "dynamic-project",
          data,
          zIndexOrder: nextZ,
        };

        return [...prev.map((w) => ({ ...w, isFocused: false })), newWindow];
      }

      const existing = prev.find((w) => w.id === id);
      if (!existing) return prev;

      return prev.map((w) =>
        w.id === id
          ? { ...w, isOpen: true, isMinimized: false, isFocused: true, zIndexOrder: nextZ }
          : { ...w, isFocused: false }
      );
    });
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    delete scrollPositionsRef.current[id];

    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      if (!target) return prev;

      const spec = STATIC_SIZES[id];
      const nextWindows =
        target.type === "dynamic-project"
          ? prev.filter((w) => w.id !== id)
          : prev.map((w) => {
              if (w.id !== id) return w;
              const bounds = spec ? computeBounds(spec.w, spec.h, spec.idx) : null;
              return {
                ...w,
                isOpen: false,
                isMinimized: false,
                isFocused: false,
                initialX: bounds?.x ?? w.initialX,
                initialY: bounds?.y ?? w.initialY,
              };
            });

      const visible = nextWindows.filter((w) => w.isOpen && !w.isMinimized);
      if (visible.length === 0) return nextWindows;

      const topWindow = visible.reduce((a, b) => (a.zIndexOrder > b.zIndexOrder ? a : b));
      return nextWindows.map((w) => ({
        ...w,
        isFocused: w.id === topWindow.id,
      }));
    });
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const nextWindows = prev.map((w) =>
        w.id === id ? { ...w, isMinimized: true, isFocused: false } : w
      );
      const visible = nextWindows.filter((w) => w.isOpen && !w.isMinimized);
      if (visible.length === 0) return nextWindows;

      const topWindow = visible.reduce((a, b) => (a.zIndexOrder > b.zIndexOrder ? a : b));
      return nextWindows.map((w) => ({
        ...w,
        isFocused: w.id === topWindow.id,
      }));
    });
  }, []);

  const minimizeAllWindows = useCallback(() => {
    setWindows((prev) =>
      prev.map((w) => (w.isOpen ? { ...w, isMinimized: true, isFocused: false } : w))
    );
  }, []);

  const updateWindowPosition = useCallback((id: WindowId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, initialX: x, initialY: y } : w))
    );
  }, []);

  const updateWindowSize = useCallback((id: WindowId, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, initialWidth: width, initialHeight: height } : w
      )
    );
  }, []);

  const resetWindowPosition = useCallback((id: WindowId) => {
    const spec = STATIC_SIZES[id];
    if (!spec) return;
    const bounds = computeBounds(spec.w, spec.h, spec.idx);
    scrollPositionsRef.current[id] = 0;

    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              initialX: bounds.x,
              initialY: bounds.y,
              initialWidth: bounds.w,
              initialHeight: bounds.h,
            }
          : w
      )
    );
  }, []);

  const contextValue = useMemo(
    () => ({
      windows,
      openWindow,
      closeWindow,
      minimizeWindow,
      minimizeAllWindows,
      focusWindow,
      updateWindowPosition,
      updateWindowSize,
      getWindowScroll,
      setWindowScroll,
      resetWindowPosition,
    }),
    [
      windows,
      openWindow,
      closeWindow,
      minimizeWindow,
      minimizeAllWindows,
      focusWindow,
      updateWindowPosition,
      updateWindowSize,
      getWindowScroll,
      setWindowScroll,
      resetWindowPosition,
    ]
  );

  return (
    <WindowManagerContext.Provider value={contextValue}>
      {children}
    </WindowManagerContext.Provider>
  );
};

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext);
  if (context === undefined) {
    throw new Error("useWindowManager must be used within a WindowManagerProvider");
  }
  return context;
};

export const useOptionalWindowManager = () => useContext(WindowManagerContext);
