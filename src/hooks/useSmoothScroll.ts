import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { useDeviceCapabilities } from './useReducedMotion';

/**
 * Initializes Lenis smooth scrolling
 * Automatically disabled on mobile devices for performance
 */
export function useSmoothScroll() {
    const { isMobile, isLowEnd } = useDeviceCapabilities();

    useEffect(() => {
        // Disable smooth scroll on mobile and low-end devices
        if (isMobile || isLowEnd) {
            return;
        }

        // Initialize Lenis with minimal configuration
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
        });

        // Animation frame loop
        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Cleanup
        return () => {
            lenis.destroy();
        };
    }, [isMobile, isLowEnd]);
}

/**
 * Scroll to a specific element smoothly
 */
export function scrollToElement(selector: string, offset = 0) {
    const element = document.querySelector(selector);
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({
        top,
        behavior: 'smooth',
    });
}
