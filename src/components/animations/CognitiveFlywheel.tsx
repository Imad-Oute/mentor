import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Database, Brain, Zap } from "lucide-react";
import gsap from "gsap";
import { useConditionalAnimation } from "@/hooks/useReducedMotion";
import { useInViewport } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

interface CognitiveFlywheelProps {
    className?: string;
}

const stages = [
    {
        icon: Database,
        title: "Data Collection",
        description: "Gather insights from every interaction",
        color: "text-primary",
    },
    {
        icon: Brain,
        title: "Analysis",
        description: "AI processes and learns patterns",
        color: "text-accent",
    },
    {
        icon: Zap,
        title: "Execution",
        description: "Automated actions and improvements",
        color: "text-primary",
    },
];

export function CognitiveFlywheel({ className }: CognitiveFlywheelProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const circleRef = useRef<SVGCircleElement>(null);
    const arrowRef = useRef<SVGPathElement>(null);
    const { shouldAnimate } = useConditionalAnimation();
    const isInView = useInViewport(containerRef, 0.3);
    const [activeStage, setActiveStage] = useState(0);

    useEffect(() => {
        if (!shouldAnimate || !isInView) return;

        // Rotate the circular arrow
        if (arrowRef.current) {
            gsap.to(arrowRef.current, {
                rotation: 360,
                transformOrigin: "50% 50%",
                duration: 8,
                ease: "none",
                repeat: -1,
            });
        }

        // Animate the circle stroke
        if (circleRef.current) {
            gsap.to(circleRef.current, {
                strokeDashoffset: 0,
                duration: 8,
                ease: "none",
                repeat: -1,
            });
        }

        // Cycle through stages
        const interval = setInterval(() => {
            setActiveStage((prev) => (prev + 1) % stages.length);
        }, 2666); // 8 seconds / 3 stages

        return () => clearInterval(interval);
    }, [shouldAnimate, isInView]);

    return (
        <div ref={containerRef} className={cn("relative w-full max-w-4xl mx-auto py-20", className)}>
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    The <span className="text-gradient">Cognitive Flywheel</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    A continuous loop of learning and improvement that compounds over time
                </p>
            </motion.div>

            <div className="relative flex items-center justify-center">
                {/* Central SVG Circle */}
                <div className="relative w-96 h-96">
                    <svg
                        className="w-full h-full"
                        viewBox="0 0 200 200"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Gradient definitions */}
                        <defs>
                            <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="hsl(216, 100%, 50%)" />
                                <stop offset="50%" stopColor="hsl(200, 100%, 45%)" />
                                <stop offset="100%" stopColor="hsl(216, 100%, 50%)" />
                            </linearGradient>
                        </defs>

                        {/* Background circle */}
                        <circle
                            cx="100"
                            cy="100"
                            r="80"
                            stroke="hsl(var(--border))"
                            strokeWidth="1"
                            fill="none"
                            opacity="0.3"
                        />

                        {/* Animated circle */}
                        <motion.circle
                            ref={circleRef}
                            cx="100"
                            cy="100"
                            r="80"
                            stroke="url(#circleGradient)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray="502"
                            strokeDashoffset="502"
                            initial={{ strokeDashoffset: 502 }}
                            whileInView={{ strokeDashoffset: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        />

                        {/* Rotating arrow */}
                        <motion.path
                            ref={arrowRef}
                            d="M 100 20 L 105 30 L 95 30 Z"
                            fill="hsl(216, 100%, 50%)"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        />
                    </svg>

                    {/* Stage Nodes */}
                    {stages.map((stage, index) => {
                        const angle = (index * 120 - 90) * (Math.PI / 180);
                        const x = Math.cos(angle) * 120 + 192;
                        const y = Math.sin(angle) * 120 + 192;

                        return (
                            <motion.div
                                key={index}
                                className="absolute"
                                style={{
                                    left: `${x}px`,
                                    top: `${y}px`,
                                    transform: "translate(-50%, -50%)",
                                }}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                            >
                                <div
                                    className={cn(
                                        "relative glass-strong rounded-full p-6 shadow-premium transition-all duration-500",
                                        activeStage === index && "glow-blue scale-110"
                                    )}
                                >
                                    <stage.icon className={cn("w-8 h-8", stage.color)} />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Stage Descriptions */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                {stages.map((stage, index) => (
                    <motion.div
                        key={index}
                        className={cn(
                            "text-center p-6 rounded-premium transition-all duration-500",
                            activeStage === index && "glass shadow-premium"
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    >
                        <stage.icon className={cn("w-12 h-12 mx-auto mb-4", stage.color)} />
                        <h3 className="text-xl font-bold mb-2">{stage.title}</h3>
                        <p className="text-sm text-muted-foreground">{stage.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* Active Stage Indicator */}
            <motion.div
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.2 }}
            >
                <p className="text-sm text-muted-foreground mb-2">Currently Processing</p>
                <motion.h4
                    key={activeStage}
                    className="text-2xl font-bold text-gradient"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    {stages[activeStage].title}
                </motion.h4>
            </motion.div>
        </div>
    );
}
