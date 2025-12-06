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

/**
 * Detects device type for animation complexity adjustment
 */
export function useDeviceCapabilities() {
    const [capabilities, setCapabilities] = useState({
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isLowEnd: false,
        shouldReduceMotion: false,
    });

    useEffect(() => {
        if (typeof window === "undefined") return;

        const updateCapabilities = () => {
            const width = window.innerWidth;
            const isMobile = width < 768;
            const isTablet = width >= 768 && width < 1024;
            const isDesktop = width >= 1024;

            // Detect if device is low-end (simplified check)
            const isLowEnd = (navigator.hardwareConcurrency || 0) < 4;

            setCapabilities({
                isMobile,
                isTablet,
                isDesktop,
                isLowEnd,
                shouldReduceMotion: isMobile || isLowEnd,
            });
        };

        updateCapabilities();
        window.addEventListener('resize', updateCapabilities);

        return () => window.removeEventListener('resize', updateCapabilities);
    }, []);

    return capabilities;
}

/**
 * Hook to conditionally apply animations based on user preferences and device
 */
export function useConditionalAnimation() {
    const prefersReducedMotion = useReducedMotion();
    const { shouldReduceMotion } = useDeviceCapabilities();

    const shouldAnimate = !prefersReducedMotion && !shouldReduceMotion;

    return {
        shouldAnimate,
        prefersReducedMotion,
        shouldReduceMotion,
    };
}
