import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

type DisplayMode = "classic" | "windows";

interface DisplayModeContextType {
  mode: DisplayMode;
  setMode: (mode: DisplayMode) => void;
}

const DisplayModeContext = createContext<DisplayModeContextType | undefined>(undefined);

export const DisplayModeProvider = ({ children }: { children: ReactNode }) => {
  const isMobile = useIsMobile();
  const [mode, setMode] = useState<DisplayMode>(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return "classic";
    }
    return "windows";
  });

  useEffect(() => {
    if (isMobile) {
      setMode("classic");
    }
  }, [isMobile]);

  return (
    <DisplayModeContext.Provider value={{ mode, setMode }}>
      {children}
    </DisplayModeContext.Provider>
  );
};

export const useDisplayMode = () => {
  const context = useContext(DisplayModeContext);
  if (context === undefined) {
    throw new Error("useDisplayMode must be used within a DisplayModeProvider");
  }
  return context;
};
