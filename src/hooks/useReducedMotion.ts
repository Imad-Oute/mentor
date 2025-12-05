import { useEffect, useState } from "react";

/**
 * Custom hook to detect user's reduced motion preference
 * Returns true if user prefers reduced motion
 * 
 * @returns boolean - true if prefers-reduced-motion is set
 * 
 * @example
 * const shouldReduceMotion = useReducedMotion();
 * const variants = shouldReduceMotion ? simpleVariants : complexVariants;
 */
export const useReducedMotion = (): boolean => {
    const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

    useEffect(() => {
        // Check if window is available (SSR safety)
        if (typeof window === "undefined") {
            return;
        }

        // Create media query
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

        // Set initial value
        setShouldReduceMotion(mediaQuery.matches);

        // Create event listener for changes
        const handleChange = (event: MediaQueryListEvent) => {
            setShouldReduceMotion(event.matches);
        };

        // Add listener (use addEventListener for better browser support)
        mediaQuery.addEventListener("change", handleChange);

        // Cleanup
        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    return shouldReduceMotion;
};
