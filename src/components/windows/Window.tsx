import React, { useRef, useState, useEffect, useCallback, memo } from "react";
import { X, Minus, Square, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { WindowId, useWindowManager, WINDOW_CONFIGS } from "./useWindowManager";
import { useIsMobile } from "@/hooks/use-mobile";

interface WindowProps {
  id: WindowId;
  title: string;
  fileName: string;
  children: React.ReactNode;
  isFocused: boolean;
  zIndexOrder: number;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
}

const MIN_WIDTH = 340;
const MIN_HEIGHT = 240;
const TASKBAR_HEIGHT = 44;
const TITLEBAR_HEIGHT = 36;

export const Window = memo(
  ({
    id,
    title,
    fileName,
    children,
    isFocused,
    zIndexOrder,
    initialX,
    initialY,
    initialWidth,
    initialHeight,
  }: WindowProps) => {
    const {
      closeWindow,
      minimizeWindow,
      focusWindow,
      updateWindowPosition,
      updateWindowSize,
      getWindowScroll,
      setWindowScroll,
    } = useWindowManager();

    const windowRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const isMobile = useIsMobile();

    const [isMaximized, setIsMaximized] = useState(false);
    const [isInteracting, setIsInteracting] = useState(false);

    // Refs mutables pour drag & resize à 60fps sans re-render React à chaque pixel
    const geomRef = useRef({
      x: initialX,
      y: initialY,
      width: initialWidth,
      height: initialHeight,
    });
    const prevGeomRef = useRef({ ...geomRef.current });

    // Synchroniser si resetWindowPosition change les props initiales
    useEffect(() => {
      if (isMaximized) return;
      geomRef.current = {
        x: initialX,
        y: initialY,
        width: initialWidth,
        height: initialHeight,
      };
      const el = windowRef.current;
      if (el) {
        el.style.transform = `translate3d(${initialX}px, ${initialY}px, 0)`;
        el.style.width = `${initialWidth}px`;
        el.style.height = `${initialHeight}px`;
      }
    }, [initialX, initialY, initialWidth, initialHeight, isMaximized]);

    // Restauration du scroll au montage
    useEffect(() => {
      if (contentRef.current) {
        contentRef.current.scrollTop = getWindowScroll(id);
      }
    }, [id, getWindowScroll]);

    const handleScroll = useCallback(() => {
      if (contentRef.current) {
        setWindowScroll(id, contentRef.current.scrollTop);
      }
    }, [id, setWindowScroll]);

    const handleMaximize = useCallback(() => {
      const el = windowRef.current;
      if (!el) return;

      if (isMaximized) {
        const prev = prevGeomRef.current;
        geomRef.current = { ...prev };
        el.style.transform = `translate3d(${prev.x}px, ${prev.y}px, 0)`;
        el.style.width = `${prev.width}px`;
        el.style.height = `${prev.height}px`;
        setIsMaximized(false);
      } else {
        prevGeomRef.current = { ...geomRef.current };
        el.style.transform = "translate3d(0px, 0px, 0)";
        el.style.width = "100vw";
        el.style.height = `calc(100vh - ${TASKBAR_HEIGHT}px)`;
        setIsMaximized(true);
      }
    }, [isMaximized]);

    const startInteraction = useCallback(
      (mode: "drag" | string, startEvent: React.PointerEvent) => {
        if (isMobile || isMaximized) return;
        startEvent.preventDefault();
        startEvent.stopPropagation();
        focusWindow(id);

        const el = windowRef.current;
        if (!el) return;

        setIsInteracting(true);
        const startX = startEvent.clientX;
        const startY = startEvent.clientY;
        const origin = { ...geomRef.current };
        let rafId: number | null = null;
        let nextGeom = { ...origin };

        const applyFrame = () => {
          rafId = null;
          el.style.transform = `translate3d(${nextGeom.x}px, ${nextGeom.y}px, 0)`;
          if (mode !== "drag") {
            el.style.width = `${nextGeom.width}px`;
            el.style.height = `${nextGeom.height}px`;
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          const maxY = window.innerHeight - TASKBAR_HEIGHT - TITLEBAR_HEIGHT;

          if (mode === "drag") {
            const x = Math.min(Math.max(-origin.width + 120, origin.x + dx), window.innerWidth - 120);
            const y = Math.min(Math.max(0, origin.y + dy), maxY);
            nextGeom = { ...origin, x, y };
          } else {
            let { x, y, width, height } = origin;

            if (mode.includes("right")) {
              width = Math.max(MIN_WIDTH, origin.width + dx);
            }
            if (mode.includes("left")) {
              const proposed = origin.width - dx;
              if (proposed >= MIN_WIDTH) {
                width = proposed;
                x = origin.x + dx;
              } else {
                x = origin.x + (origin.width - MIN_WIDTH);
                width = MIN_WIDTH;
              }
            }
            if (mode.includes("bottom")) {
              const maxH = window.innerHeight - TASKBAR_HEIGHT - origin.y;
              height = Math.min(maxH, Math.max(MIN_HEIGHT, origin.height + dy));
            }
            if (mode.includes("top")) {
              const proposed = origin.height - dy;
              if (proposed >= MIN_HEIGHT) {
                const newY = Math.max(0, origin.y + dy);
                height = origin.height + (origin.y - newY);
                y = newY;
              } else {
                y = origin.y + (origin.height - MIN_HEIGHT);
                height = MIN_HEIGHT;
              }
            }

            nextGeom = { x, y, width, height };
          }

          if (rafId === null) {
            rafId = requestAnimationFrame(applyFrame);
          }
        };

        const onPointerUp = () => {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            applyFrame();
          }
          geomRef.current = { ...nextGeom };
          setIsInteracting(false);
          updateWindowPosition(id, nextGeom.x, nextGeom.y);
          if (mode !== "drag") {
            updateWindowSize(id, nextGeom.width, nextGeom.height);
          }
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
      },
      [focusWindow, id, isMaximized, isMobile, updateWindowPosition, updateWindowSize]
    );

    const config = WINDOW_CONFIGS[id];
    const Icon = config?.icon ?? Square;

    return (
      <div
        ref={windowRef}
        role="dialog"
        aria-label={title}
        onPointerDown={() => focusWindow(id)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          transform: isMaximized
            ? "translate3d(0px, 0px, 0)"
            : `translate3d(${geomRef.current.x}px, ${geomRef.current.y}px, 0)`,
          width: isMaximized ? "100vw" : `${geomRef.current.width}px`,
          height: isMaximized
            ? `calc(100vh - ${TASKBAR_HEIGHT}px)`
            : `${geomRef.current.height}px`,
          zIndex: zIndexOrder,
          willChange: isInteracting ? "transform, width, height" : "auto",
        }}
        className={cn(
          "bg-surface border flex flex-col overflow-hidden",
          isMaximized ? "rounded-none border-x-0 border-t-0" : "rounded-md",
          isFocused ? "border-primary/70" : "border-border",
          isInteracting && "select-none"
        )}
      >
        {/* Barre de titre fine conforme à la charte (primary si active, surface-2 sinon) */}
        <div
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            startInteraction("drag", e);
          }}
          onDoubleClick={handleMaximize}
          className={cn(
            "flex items-center justify-between h-9 px-3 shrink-0 select-none border-b transition-colors duration-150",
            isFocused
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-surface-2 text-muted-foreground border-border",
            !isMaximized && "cursor-grab active:cursor-grabbing"
          )}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span className="font-mono text-xs font-semibold truncate">{title}</span>
            <span
              className={cn(
                "hidden sm:inline font-mono text-[11px] truncate",
                isFocused ? "opacity-75" : "opacity-60"
              )}
            >
              — {fileName}
            </span>
          </div>

          {/* Boutons de contrôle fenêtre */}
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(id);
              }}
              aria-label="Réduire"
              title="Réduire"
              className={cn(
                "h-6 w-6 inline-flex items-center justify-center rounded-sm transition-colors",
                isFocused
                  ? "hover:bg-primary-foreground/15"
                  : "hover:bg-border text-foreground"
              )}
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleMaximize();
              }}
              aria-label={isMaximized ? "Restaurer" : "Agrandir"}
              title={isMaximized ? "Restaurer" : "Agrandir"}
              className={cn(
                "h-6 w-6 inline-flex items-center justify-center rounded-sm transition-colors",
                isFocused
                  ? "hover:bg-primary-foreground/15"
                  : "hover:bg-border text-foreground"
              )}
            >
              {isMaximized ? (
                <Copy className="h-3 w-3" strokeWidth={2} />
              ) : (
                <Square className="h-3 w-3" strokeWidth={2} />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(id);
              }}
              aria-label="Fermer"
              title="Fermer"
              className="h-6 w-6 inline-flex items-center justify-center rounded-sm transition-colors hover:bg-destructive hover:text-destructive-foreground"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Zone de contenu */}
        <div
          ref={contentRef}
          onScroll={handleScroll}
          className="flex-grow overflow-y-auto bg-background"
        >
          {children}
        </div>

        {/* Poignées de redimensionnement (Desktop uniquement) */}
        {!isMaximized && !isMobile && (
          <>
            <div
              className="absolute right-0 top-9 bottom-2 w-1.5 cursor-ew-resize z-10"
              onPointerDown={(e) => startInteraction("right", e)}
            />
            <div
              className="absolute left-0 top-9 bottom-2 w-1.5 cursor-ew-resize z-10"
              onPointerDown={(e) => startInteraction("left", e)}
            />
            <div
              className="absolute bottom-0 left-2 right-2 h-1.5 cursor-ns-resize z-10"
              onPointerDown={(e) => startInteraction("bottom", e)}
            />
            <div
              className="absolute top-0 left-2 right-2 h-1 cursor-ns-resize z-10"
              onPointerDown={(e) => startInteraction("top", e)}
            />
            <div
              className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize z-20"
              onPointerDown={(e) => startInteraction("bottom-right", e)}
            />
            <div
              className="absolute bottom-0 left-0 w-3.5 h-3.5 cursor-nesw-resize z-20"
              onPointerDown={(e) => startInteraction("bottom-left", e)}
            />
            <div
              className="absolute top-0 right-0 w-3.5 h-3.5 cursor-nesw-resize z-20"
              onPointerDown={(e) => startInteraction("top-right", e)}
            />
            <div
              className="absolute top-0 left-0 w-3.5 h-3.5 cursor-nwse-resize z-20"
              onPointerDown={(e) => startInteraction("top-left", e)}
            />
          </>
        )}
      </div>
    );
  }
);

Window.displayName = "Window";
