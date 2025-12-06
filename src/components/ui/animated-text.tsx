import { motion } from "framer-motion";
import { VARIANTS, STAGGER } from "@/lib/motion-config";
import { useConditionalAnimation } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
    text: string;
    className?: string;
    staggerDelay?: number;
    variant?: "fadeInUp" | "slideInLeft" | "slideInRight";
    as?: "p" | "span" | "div";
}

export function AnimatedText({
    text,
    className,
    staggerDelay = STAGGER.medium,
    variant = "fadeInUp",
    as: Component = "p",
}: AnimatedTextProps) {
    const { shouldAnimate } = useConditionalAnimation();

    if (!shouldAnimate) {
        return <Component className={className}>{text}</Component>;
    }

    const words = text.split(" ");

    return (
        <Component className={cn("overflow-hidden", className)}>
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    className="inline-block mr-[0.25em]"
                    variants={VARIANTS[variant]}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                    transition={{
                        delay: index * (staggerDelay / 1000),
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </Component>
    );
}

interface AnimatedHeadlineProps {
    text: string;
    className?: string;
    gradient?: boolean;
    staggerDelay?: number;
    size?: "sm" | "md" | "lg" | "xl";
}

export function AnimatedHeadline({
    text,
    className,
    gradient = false,
    staggerDelay = STAGGER.headline,
    size = "xl",
}: AnimatedHeadlineProps) {
    const { shouldAnimate } = useConditionalAnimation();

    const sizeClasses = {
        sm: "text-2xl md:text-3xl",
        md: "text-3xl md:text-4xl",
        lg: "text-4xl md:text-5xl",
        xl: "text-5xl md:text-7xl",
    };

    if (!shouldAnimate) {
        return (
            <h1
                className={cn(
                    "font-bold leading-tight",
                    sizeClasses[size],
                    gradient && "text-gradient",
                    className
                )}
            >
                {text}
            </h1>
        );
    }

    const words = text.split(" ");

    return (
        <h1
            className={cn(
                "font-bold leading-tight overflow-hidden",
                sizeClasses[size],
                className
            )}
        >
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    className={cn(
                        "inline-block mr-[0.25em]",
                        gradient && "text-gradient"
                    )}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                    transition={{
                        duration: 0.6,
                        delay: index * (staggerDelay / 1000),
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </h1>
    );
}

interface AnimatedLettersProps {
    text: string;
    className?: string;
    staggerDelay?: number;
}

export function AnimatedLetters({
    text,
    className,
    staggerDelay = 30,
}: AnimatedLettersProps) {
    const { shouldAnimate } = useConditionalAnimation();

    if (!shouldAnimate) {
        return <span className={className}>{text}</span>;
    }

    const letters = text.split("");

    return (
        <span className={cn("inline-block", className)}>
            {letters.map((letter, index) => (
                <motion.span
                    key={index}
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.3,
                        delay: index * (staggerDelay / 1000),
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </span>
    );
}
