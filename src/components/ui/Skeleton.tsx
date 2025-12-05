import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "text" | "circular" | "rectangular";
    animation?: "pulse" | "wave" | "none";
}

/**
 * Skeleton - Loading placeholder component
 * Provides visual feedback while content is loading
 * Respects prefers-reduced-motion by disabling animation
 */
function Skeleton({
    className,
    variant = "default",
    animation = "pulse",
    ...props
}: SkeletonProps) {
    const variantClasses = {
        default: "rounded-md",
        text: "rounded h-4",
        circular: "rounded-full",
        rectangular: "rounded-none",
    };

    const animationClasses = {
        pulse: "animate-pulse",
        wave: "animate-shimmer",
        none: "",
    };

    return (
        <div
            className={cn(
                "bg-muted",
                variantClasses[variant],
                animationClasses[animation],
                className
            )}
            {...props}
        />
    );
}

export { Skeleton };
