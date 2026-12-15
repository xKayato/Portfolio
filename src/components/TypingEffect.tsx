import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface TypingEffectProps {
  text: string;
  speed?: number;
  className?: string;
  showCursor?: boolean;
  onFinish?: () => void;
}

export const TypingEffect: React.FC<TypingEffectProps> = ({
  text,
  speed = 70,
  className,
  showCursor = true,
  onFinish,
}) => {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [displayedText, setDisplayedText] = useState(prefersReducedMotion ? text : "");
  const [isFinished, setIsFinished] = useState(prefersReducedMotion);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(text);
      setIsFinished(true);
      onFinishRef.current?.();
      return;
    }

    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    }

    if (!isFinished) {
      setIsFinished(true);
      onFinishRef.current?.();
    }
  }, [displayedText, text, speed, isFinished, prefersReducedMotion]);

  return (
    <span className={cn("font-mono", className)}>
      {displayedText}
      {showCursor && (
        <span
          aria-hidden="true"
          className="inline-block w-[0.55ch] h-[0.95em] ml-1 align-middle bg-primary animate-blink-caret"
        />
      )}
    </span>
  );
};
