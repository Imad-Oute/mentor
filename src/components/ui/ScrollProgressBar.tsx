import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * ScrollProgressBar - Shows reading progress at the top of the page
 * Respects prefers-reduced-motion
 */
export const ScrollProgressBar = () => {
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll();

    // Add spring physics for smooth animation
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    if (shouldReduceMotion) {
        return null; // Hide progress bar if user prefers reduced motion
    }

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-primary origin-left z-50"
            style={{ scaleX }}
        />
    );
};
