import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { useConditionalAnimation } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface LogoSplitAnimationProps {
    className?: string;
    logoSrc: string;
}

export function LogoSplitAnimation({ className, logoSrc }: LogoSplitAnimationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const { shouldAnimate } = useConditionalAnimation();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const leftX = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
    const rightX = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);

    useEffect(() => {
        if (!shouldAnimate) return;

        // Initial glow pulse
        gsap.to(".logo-glow", {
            opacity: 0.6,
            scale: 1.1,
            duration: 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });
    }, [shouldAnimate]);

    if (!shouldAnimate) {
        return (
            <div ref={containerRef} className={cn("relative py-20", className)}>
                <div className="flex items-center justify-center">
                    <img src={logoSrc} alt="MyMentor Logo" className="h-16 w-auto" />
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className={cn("relative h-screen flex items-center justify-center", className)}>
            <div className="relative w-full max-w-4xl mx-auto px-4">
                {/* Left Half - Brain */}
                <motion.div
                    ref={leftRef}
                    className="absolute left-1/2 top-1/2 -translate-x-full -translate-y-1/2"
                    style={{ x: leftX, opacity }}
                >
                    <div className="relative">
                        <div className="logo-glow absolute inset-0 -m-8 bg-primary/30 rounded-full blur-3xl" />
                        <img src={logoSrc} alt="Brain" className="relative h-24 w-auto" />
                        <motion.p
                            className="text-center mt-4 text-lg font-semibold text-primary"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: scrollYProgress.get() > 0.1 ? 1 : 0, y: scrollYProgress.get() > 0.1 ? 0 : 10 }}
                            transition={{ duration: 0.4 }}
                        >
                            The Brain
                        </motion.p>
                    </div>
                </motion.div>

                {/* Right Half - Hands */}
                <motion.div
                    ref={rightRef}
                    className="absolute left-1/2 top-1/2 -translate-y-1/2"
                    style={{ x: rightX, opacity }}
                >
                    <div className="relative">
                        <div className="logo-glow absolute inset-0 -m-8 bg-accent/30 rounded-full blur-3xl" />
                        <img src={logoSrc} alt="Hands" className="relative h-24 w-auto" />
                        <motion.p
                            className="text-center mt-4 text-lg font-semibold text-accent"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: scrollYProgress.get() > 0.1 ? 1 : 0, y: scrollYProgress.get() > 0.1 ? 0 : 10 }}
                            transition={{ duration: 0.4 }}
                        >
                            The Hands
                        </motion.p>
                    </div>
                </motion.div>

                {/* Connecting Line */}
                <motion.div
                    ref={lineRef}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-0.5 w-32 bg-gradient-primary"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{
                        scaleX: scrollYProgress.get() > 0.1 ? 1 : 0,
                        opacity: scrollYProgress.get() > 0.1 ? 1 : 0,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />

                {/* Initial State - Full Logo */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                >
                    <div className="relative">
                        <div className="logo-glow absolute inset-0 -m-8 bg-primary/30 rounded-full blur-3xl" />
                        <img src={logoSrc} alt="MyMentor" className="relative h-24 w-auto" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
