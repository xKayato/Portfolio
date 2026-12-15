import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

/**
 * Logo TD adaptatif conforme à la charte :
 * - Mode jour : deloup-logo.png (T bleu #0030c1, D gris #777777)
 * - Mode nuit : deloup-logo-sombre.png (T cyan #66ccff, D gris clair #b4b4bc)
 * Posé directement sur le fond, sans tuile, ni cadre, ni déformation.
 */
export const Logo = ({ className }: LogoProps) => {
  return (
    <span className="inline-flex items-center select-none">
      <img
        src="/deloup-logo.png"
        alt="Logo Thomas Deloup"
        width={128}
        height={80}
        decoding="async"
        className={cn("h-8 w-auto object-contain block dark:hidden", className)}
      />
      <img
        src="/deloup-logo-sombre.png"
        alt="Logo Thomas Deloup"
        width={128}
        height={80}
        decoding="async"
        className={cn("h-8 w-auto object-contain hidden dark:block", className)}
      />
    </span>
  );
};
