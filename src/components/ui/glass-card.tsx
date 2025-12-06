import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "strong";
    hover?: boolean;
    glow?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ className, variant = "default", hover = false, glow = false, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-premium p-6",
                    variant === "default" && "glass",
                    variant === "strong" && "glass-strong",
                    hover && "parallax-hover",
                    glow && "glow-blue",
                    className
                )}
                {...props}
            />
        );
    }
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
