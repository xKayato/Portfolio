import React, { memo } from "react";

interface Star {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  twinkle?: boolean;
  delay?: string;
}

// Semis déterministe de 64 points fins (1–2px, opacité 40–80%) conforme à la charte
const STARS: Star[] = Array.from({ length: 64 }, (_, i) => {
  // Générateur pseudo-aléatoire déterministe (évite tout calcul ou décalage d'hydratation)
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 43758.5453;
  const s3 = Math.sin((i + 1) * 39.425) * 43758.5453;
  const randX = s1 - Math.floor(s1);
  const randY = s2 - Math.floor(s2);
  const randR = s3 - Math.floor(s3);

  return {
    cx: Number((randX * 100).toFixed(2)),
    cy: Number((randY * 100).toFixed(2)),
    r: randR > 0.72 ? 1.5 : 1,
    opacity: Number((0.4 + randR * 0.4).toFixed(2)),
    twinkle: i % 5 === 0,
    delay: `${(i % 7) * 0.9}s`,
  };
});

/**
 * Champ d'étoiles ultra-léger en un seul SVG (remplace 100 divs animées).
 * S'adapte automatiquement aux modes Nuit (#FFFFFF) et Jour (#94A3B8) via --star-color.
 */
const StarField: React.FC = memo(() => {
  return (
    <svg
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none select-none z-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {STARS.map((star, index) => (
        <circle
          key={index}
          cx={`${star.cx}%`}
          cy={`${star.cy}%`}
          r={star.r}
          fill="var(--star-color)"
          fillOpacity={star.opacity}
          className={star.twinkle ? "animate-star-twinkle" : undefined}
          style={star.twinkle ? { animationDelay: star.delay } : undefined}
        />
      ))}
    </svg>
  );
});

StarField.displayName = "StarField";

export default StarField;
