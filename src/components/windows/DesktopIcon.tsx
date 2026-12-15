import { cn } from "@/lib/utils";
import { WindowId, WINDOW_CONFIGS, useWindowManager } from "./useWindowManager";

interface DesktopIconProps {
  windowId: WindowId;
}

export const DesktopIcon = ({ windowId }: DesktopIconProps) => {
  const { openWindow, windows } = useWindowManager();
  const config = WINDOW_CONFIGS[windowId];
  if (!config) return null;

  const Icon = config.icon;
  const winState = windows.find((w) => w.id === windowId);
  const isActive = Boolean(winState?.isOpen && !winState?.isMinimized);

  return (
    <button
      type="button"
      onClick={() => openWindow(windowId)}
      className={cn(
        "group flex flex-col items-center justify-start w-[92px] p-2 rounded-md border transition-colors duration-150 select-none text-center",
        isActive
          ? "bg-primary-weak/60 border-primary/50"
          : "bg-transparent border-transparent hover:bg-surface/80 hover:border-border"
      )}
    >
      <div
        className={cn(
          "h-11 w-11 rounded-md border flex items-center justify-center mb-1.5 transition-colors",
          isActive
            ? "bg-surface border-primary text-primary"
            : "bg-surface border-border text-primary group-hover:border-primary/60"
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <span className="text-[11px] font-mono leading-tight text-foreground break-words line-clamp-2">
        {config.title}
      </span>
    </button>
  );
};
