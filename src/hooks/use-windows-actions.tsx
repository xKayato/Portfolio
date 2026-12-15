import { useCallback } from "react";
import { useIsWindowsMode } from "./use-windows-mode";
import { useOptionalWindowManager } from "@/components/windows/useWindowManager";
import type { Project } from "@/data/content";

export function useWindowsActions() {
  const isWindowsMode = useIsWindowsMode();
  const manager = useOptionalWindowManager();

  const openWindow = useCallback(
    (id: string, data?: Project) => {
      if (manager) {
        manager.openWindow(id, data);
      }
    },
    [manager]
  );

  const resetWindowPosition = useCallback(
    (id: string) => {
      if (manager) {
        manager.resetWindowPosition(id);
      }
    },
    [manager]
  );

  return {
    isWindowsMode,
    openWindow,
    resetWindowPosition,
  };
}
