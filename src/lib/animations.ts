import { Variants } from "framer-motion";

/**
 * Standard fade-in-up animation variant
 * Used for entrance animations with subtle upward motion
 */
export const fadeInUp: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

/**
 * Fade-in variant without vertical motion
 * Used for simple opacity transitions
 */
export const fadeIn: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
};

/**
 * Slide-in from left variant
 */
export const slideInLeft: Variants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
};

/**
 * Slide-in from right variant
 */
export const slideInRight: Variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
};

/**
 * Scale-in variant for emphasis
 */
export const scaleIn: Variants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
};

/**
 * Container variant for staggered children animations
 * Use with motion.div and stagger children
 */
export const staggerContainer: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.05,
        },
    },
    exit: {
        transition: {
            staggerChildren: 0.05,
            staggerDirection: -1,
        },
    },
};

/**
 * Page transition variants
 * Used for full-page route transitions
 */
export const pageVariants: Variants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
};

/**
 * Standard transition configuration
 * Provides consistent timing across animations
 */
export const standardTransition = {
    duration: 0.3,
    ease: "easeInOut",
};

/**
 * Spring transition for bouncy effects
 */
export const springTransition = {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
};

/**
 * Viewport configuration for scroll-triggered animations
 * Optimized to trigger once and reduce re-renders
 */
export const viewportConfig = {
    once: true,
    margin: "-50px",
    amount: 0.3,
};

/**
 * Helper function to get animation variants based on reduced motion preference
 * @param shouldReduce - Whether to reduce motion
 * @param variants - The animation variants to use
 * @returns Variants with reduced motion if needed
 */
export const getReducedMotionVariants = (
    shouldReduce: boolean,
    variants: Variants
): Variants => {
    if (shouldReduce) {
        return {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
        };
    }
    return variants;
};
