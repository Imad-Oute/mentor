/**
 * Dynamic Animation Loader
 * Lazy-loads heavy animation libraries to reduce initial bundle size
 */

/**
 * Dynamically load GSAP
 * Use this when you need advanced timeline animations
 * 
 * @example
 * const gsap = await loadGsap();
 * gsap.to(element, { x: 100, duration: 1 });
 */
export const loadGsap = async () => {
    const gsap = await import("gsap");
    console.log("GSAP loaded dynamically");
    return gsap.default || gsap;
};

/**
 * Dynamically load Lottie
 * Use this for Lottie animations
 * 
 * @example
 * const lottie = await loadLottie();
 * lottie.loadAnimation({ container, animationData });
 */
export const loadLottie = async () => {
    const lottie = await import("lottie-web");
    console.log("Lottie loaded dynamically");
    return lottie.default || lottie;
};

/**
 * Dynamically load Three.js and React Three Fiber
 * Use this for 3D graphics
 * 
 * @example
 * const { Canvas } = await loadThree();
 */
export const loadThree = async () => {
    const [three, fiber] = await Promise.all([
        import("three"),
        import("@react-three/fiber"),
    ]);
    console.log("Three.js and React Three Fiber loaded dynamically");
    return {
        THREE: three,
        ...fiber,
    };
};

/**
 * Preload animation library
 * Call this to preload a library without blocking
 * 
 * @example
 * preloadAnimationLib(loadGsap);
 */
export const preloadAnimationLib = (loader: () => Promise<any>) => {
    // Use requestIdleCallback if available, otherwise setTimeout
    if ("requestIdleCallback" in window) {
        requestIdleCallback(() => loader());
    } else {
        setTimeout(() => loader(), 1);
    }
};
