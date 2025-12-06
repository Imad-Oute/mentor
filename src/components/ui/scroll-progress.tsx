import { useScrollProgress } from "@/hooks/useScrollProgress";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollProgressProps {
    className?: string;
    showPercentage?: boolean;
}

export function ScrollProgress({ className, showPercentage = false }: ScrollProgressProps) {
    const progress = useScrollProgress();

    return (
        <div className={cn("fixed top-0 left-0 right-0 z-50", className)}>
            <motion.div
                className="h-1 bg-gradient-primary origin-left"
                style={{ scaleX: progress }}
                initial={{ scaleX: 0 }}
            />
            {showPercentage && (
                <div className="absolute top-2 right-4 text-xs text-muted-foreground font-mono">
                    {Math.round(progress * 100)}%
                </div>
            )}
        </div>
    );
}
