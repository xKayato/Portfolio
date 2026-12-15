import * as React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TechButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const TechButton = React.forwardRef<HTMLButtonElement, TechButtonProps>(
  ({ className, variant = "default", size, children, ...props }, ref) => {
    let variantClasses = "";

    switch (variant) {
      case "default":
        variantClasses =
          "bg-primary text-primary-foreground border border-primary hover:bg-primary/90 font-medium";
        break;
      case "secondary":
        variantClasses =
          "bg-surface-2 text-foreground border border-border hover:border-primary/60 hover:bg-surface-2/80";
        break;
      case "destructive":
        variantClasses =
          "bg-destructive text-destructive-foreground border border-destructive hover:bg-destructive/90";
        break;
      case "outline":
        variantClasses =
          "bg-transparent text-foreground border border-border hover:border-primary hover:text-primary hover:bg-primary-weak/30";
        break;
      case "ghost":
        variantClasses =
          "bg-transparent text-muted-foreground hover:text-foreground hover:bg-surface-2 border border-transparent";
        break;
      case "link":
        variantClasses =
          "text-primary underline-offset-4 hover:underline border-0 px-0";
        break;
      default:
        variantClasses =
          "bg-primary text-primary-foreground border border-primary hover:bg-primary/90";
        break;
    }

    return (
      <Button
        className={cn(
          "rounded-sm transition-colors duration-150 font-sans",
          variantClasses,
          className
        )}
        variant={variant === "ghost" || variant === "link" ? variant : "default"}
        size={size}
        ref={ref}
        {...props}
      >
        {children}
      </Button>
    );
  }
);
TechButton.displayName = "TechButton";

export { TechButton };
