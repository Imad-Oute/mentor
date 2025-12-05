import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroParallaxProps {
    children: ReactNode;
    speed?: number;
}

/**
 * HeroParallax - Creates a parallax scrolling effect for hero sections
 * Uses Framer Motion's useScroll and useTransform hooks
 * Respects prefers-reduced-motion
 * 
 * @param speed - Parallax intensity (0-1, default 0.5)
 */
export const HeroParallax = ({ children, speed = 0.5 }: HeroParallaxProps) => {
    const shouldReduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    // Transform scroll progress to Y position
    const y = useTransform(scrollYProgress, [0, 1], ["0%", `${speed * 100}%`]);

    // Transform scroll progress to opacity (fade out as you scroll)
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);

    if (shouldReduceMotion) {
        return <div ref={ref}>{children}</div>;
    }

    return (
        <div ref={ref} className="relative">
            <motion.div style={{ y, opacity }}>{children}</motion.div>
        </div>
    );
};
