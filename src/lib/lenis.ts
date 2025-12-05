import Lenis from "@studio-freight/lenis";

/**
 * Initialize Lenis smooth scrolling
 * Should be called once on app mount (client-side only)
 * 
 * @returns Lenis instance or null if not in browser
 */
export const initLenis = (): Lenis | null => {
    // SSR safety check
    if (typeof window === "undefined") {
        return null;
    }

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        console.log("Lenis: Skipping smooth scroll (prefers-reduced-motion)");
        return null;
    }

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    // Request animation frame loop
    function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Expose lenis instance globally for debugging
    if (typeof window !== "undefined") {
        (window as any).lenis = lenis;
    }

    console.log("Lenis: Smooth scroll initialized");

    return lenis;
};

/**
 * Cleanup Lenis instance
 */
export const destroyLenis = (lenis: Lenis | null) => {
    if (lenis) {
        lenis.destroy();
        if (typeof window !== "undefined") {
            delete (window as any).lenis;
        }
        console.log("Lenis: Smooth scroll destroyed");
    }
};
