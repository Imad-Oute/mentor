/**
 * Animation Utilities
 * Performance helpers and device detection for animations
 */

import { BREAKPOINTS } from './motion-config';

/**
 * Detect if device is mobile
 */
export function isMobileDevice(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < BREAKPOINTS.mobile;
}

/**
 * Detect if device is tablet
 */
export function isTabletDevice(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= BREAKPOINTS.mobile && window.innerWidth < BREAKPOINTS.tablet;
}

/**
 * Detect if device is desktop
 */
export function isDesktopDevice(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= BREAKPOINTS.desktop;
}

/**
 * Get animation complexity level based on device
 * Returns: 'none' | 'low' | 'medium' | 'high'
 */
export function getAnimationComplexity(): 'none' | 'low' | 'medium' | 'high' {
    if (typeof window === 'undefined') return 'medium';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return 'none';

    const isLowEnd = (navigator.hardwareConcurrency || 0) < 4;
    if (isLowEnd) return 'low';

    if (isMobileDevice()) return 'low';
    if (isTabletDevice()) return 'medium';

    return 'high';
}

/**
 * Debounce function for performance
 */
export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout | null = null;

    return function executedFunction(...args: Parameters<T>) {
        const later = () => {
            timeout = null;
            func(...args);
        };

        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle: boolean;

    return function executedFunction(...args: Parameters<T>) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Request animation frame with fallback
 */
export const raf = typeof window !== 'undefined'
    ? window.requestAnimationFrame
    : (callback: FrameRequestCallback) => setTimeout(callback, 16);

/**
 * Cancel animation frame with fallback
 */
export const caf = typeof window !== 'undefined'
    ? window.cancelAnimationFrame
    : clearTimeout;

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, factor: number): number {
    return start + (end - start) * factor;
}

/**
 * Map a value from one range to another
 */
export function mapRange(
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
): number {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
