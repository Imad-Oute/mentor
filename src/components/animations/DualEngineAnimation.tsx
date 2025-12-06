import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Brain, Cog } from "lucide-react";
import gsap from "gsap";
import { useConditionalAnimation } from "@/hooks/useReducedMotion";
import { useInViewport } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

interface DualEngineAnimationProps {
    className?: string;
}

export function DualEngineAnimation({ className }: DualEngineAnimationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<SVGPathElement>(null);
    const particle1Ref = useRef<HTMLDivElement>(null);
    const particle2Ref = useRef<HTMLDivElement>(null);
    const particle3Ref = useRef<HTMLDivElement>(null);
    const { shouldAnimate } = useConditionalAnimation();
    const isInView = useInViewport(containerRef, 0.3);

    useEffect(() => {
        if (!shouldAnimate || !isInView) return;

        // Floating animation for nodes
        gsap.to(".dual-engine-node", {
            y: -20,
            duration: 3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: {
                each: 0.5,
                from: "start",
            },
        });

        // Particle animation along the line
        const particles = [particle1Ref.current, particle2Ref.current, particle3Ref.current];

        particles.forEach((particle, index) => {
            if (!particle) return;

            gsap.to(particle, {
                motionPath: {
                    path: lineRef.current,
                    align: lineRef.current,
                    alignOrigin: [0.5, 0.5],
                },
                duration: 4,
                delay: index * 1.3,
                ease: "none",
                repeat: -1,
            });
        });

        // Pulse glow effect
        gsap.to(".dual-engine-glow", {
            opacity: 0.6,
            scale: 1.2,
            duration: 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });

    }, [shouldAnimate, isInView]);

    return (
        <div ref={containerRef} className={cn("relative w-full max-w-4xl mx-auto py-20", className)}>
            <div className="relative flex items-center justify-between px-8 md:px-20">
                {/* Mentor Node (Brain) */}
                <motion.div
                    className="dual-engine-node relative z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="relative">
                        {/* Glow effect */}
                        <div className="dual-engine-glow absolute inset-0 -m-4 bg-primary/30 rounded-full blur-2xl" />

                        {/* Node */}
                        <div className="relative glass-strong rounded-premium p-8 shadow-premium-lg">
                            <Brain className="w-16 h-16 text-primary" />
                        </div>
                    </div>

                    {/* Label */}
                    <motion.div
                        className="mt-6 text-center"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.6 }}
                    >
                        <h3 className="text-xl font-bold text-gradient">AI Mentor</h3>
                        <p className="text-sm text-muted-foreground mt-1">The Brain</p>
                    </motion.div>
                </motion.div>

                {/* Connecting Line with Particles */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md">
                    <svg
                        className="w-full h-24"
                        viewBox="0 0 400 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Gradient definition */}
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="hsl(216, 100%, 50%)" stopOpacity="0.3" />
                                <stop offset="50%" stopColor="hsl(200, 100%, 45%)" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="hsl(216, 100%, 50%)" stopOpacity="0.3" />
                            </linearGradient>
                        </defs>

                        {/* Neural link line */}
                        <motion.path
                            ref={lineRef}
                            d="M 50 50 Q 200 20, 350 50"
                            stroke="url(#lineGradient)"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.4 }}
                        />
                    </svg>

                    {/* Particles */}
                    <div ref={particle1Ref} className="absolute w-2 h-2 bg-primary rounded-full blur-sm" />
                    <div ref={particle2Ref} className="absolute w-2 h-2 bg-accent rounded-full blur-sm" />
                    <div ref={particle3Ref} className="absolute w-2 h-2 bg-primary rounded-full blur-sm" />
                </div>

                {/* Executor Node (Cog) */}
                <motion.div
                    className="dual-engine-node relative z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className="relative">
                        {/* Glow effect */}
                        <div className="dual-engine-glow absolute inset-0 -m-4 bg-accent/30 rounded-full blur-2xl" />

                        {/* Node */}
                        <div className="relative glass-strong rounded-premium p-8 shadow-premium-lg">
                            <Cog className="w-16 h-16 text-accent" />
                        </div>
                    </div>

                    {/* Label */}
                    <motion.div
                        className="mt-6 text-center"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                    >
                        <h3 className="text-xl font-bold text-gradient">AI Assistant</h3>
                        <p className="text-sm text-muted-foreground mt-1">The Hands</p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Description */}
            <motion.p
                className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
            >
                Two AI systems working in perfect harmony. The Mentor provides strategic guidance
                while the Assistant executes your vision with precision.
            </motion.p>
        </div>
    );
}
