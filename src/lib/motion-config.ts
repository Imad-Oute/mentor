/**
 * Motion Configuration
 * Centralized motion design system for MyMentor
 */

// Animation Durations (in seconds)
export const DURATION = {
    fast: 0.3,
    medium: 0.6,
    slow: 1.2,
    verySlow: 2.0,
} as const;

// Easing Functions
export const EASING = {
    // Expo easing for smooth, natural motion
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
    easeInOutCubic: [0.65, 0, 0.35, 1] as const,
    easeOutCubic: [0.33, 1, 0.68, 1] as const,
    easeInOutQuart: [0.76, 0, 0.24, 1] as const,
} as const;

// GSAP Easing Strings
export const GSAP_EASING = {
    easeOutExpo: 'expo.out',
    easeInOutExpo: 'expo.inOut',
    easeOutBack: 'back.out(1.7)',
    easeInOutBack: 'back.inOut(1.7)',
} as const;

// Stagger Delays (in milliseconds)
export const STAGGER = {
    fast: 50,
    medium: 100,
    slow: 150,
    headline: 60,
} as const;

// Viewport Thresholds for Scroll Triggers
export const VIEWPORT = {
    threshold: 0.2, // Trigger at 20% visibility
    margin: '-10% 0px -10% 0px', // Framer Motion viewport margin
    once: true, // Animate only once
} as const;

// Scroll Trigger Configuration
export const SCROLL_TRIGGER = {
    start: 'top 80%',
    end: 'bottom 20%',
    scrub: true,
    markers: false, // Set to true for debugging
} as const;

// Animation Variants for Framer Motion
export const VARIANTS = {
    fadeInUp: {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: DURATION.medium,
                ease: EASING.easeOutExpo,
            }
        },
    },

    fadeIn: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: DURATION.medium,
            }
        },
    },

    slideInLeft: {
        hidden: { opacity: 0, x: -60 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: DURATION.medium,
                ease: EASING.easeOutExpo,
            }
        },
    },

    slideInRight: {
        hidden: { opacity: 0, x: 60 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: DURATION.medium,
                ease: EASING.easeOutExpo,
            }
        },
    },

    scaleIn: {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: DURATION.slow,
                ease: EASING.easeOutExpo,
            }
        },
    },

    staggerContainer: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: STAGGER.medium / 1000,
                delayChildren: 0.1,
            },
        },
    },
} as const;

// Glow Animation Keyframes
export const GLOW_ANIMATION = {
    initial: { boxShadow: '0 0 20px rgba(0, 102, 255, 0.3)' },
    animate: {
        boxShadow: [
            '0 0 20px rgba(0, 102, 255, 0.3)',
            '0 0 40px rgba(0, 102, 255, 0.5)',
            '0 0 20px rgba(0, 102, 255, 0.3)',
        ],
    },
    transition: {
        duration: DURATION.verySlow,
        repeat: Infinity,
        ease: 'easeInOut',
    },
} as const;

// Floating Animation
export const FLOAT_ANIMATION = {
    y: [0, -20, 0],
    transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
    },
} as const;

// Device Breakpoints
export const BREAKPOINTS = {
    mobile: 768,
    tablet: 1024,
    desktop: 1440,
} as const;
