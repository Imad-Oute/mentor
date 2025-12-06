import { motion } from "framer-motion";
import { Users, Zap } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedHeadline } from "@/components/ui/animated-text";
import { cn } from "@/lib/utils";

interface ScarcityComparisonProps {
    className?: string;
}

export function ScarcityComparison({ className }: ScarcityComparisonProps) {
    return (
        <section className={cn("py-20 px-4 bg-gradient-subtle", className)}>
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <AnimatedHeadline
                        text="Two Critical Scarcities"
                        size="lg"
                        className="mb-6"
                    />
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Elite founders have access to both. Most don't.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Mentorship Scarcity */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <GlassCard hover glow className="h-full">
                            <div className="text-center p-6">
                                <motion.div
                                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6"
                                    initial={{ scale: 0, rotate: -180 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                >
                                    <Users className="w-10 h-10 text-primary" />
                                </motion.div>

                                <h3 className="text-2xl font-bold mb-4">Mentorship Scarcity</h3>

                                <div className="space-y-4 text-left">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Elite advisors cost $500-5000/hour
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Limited availability and access
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Generic advice that doesn't scale
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            No 24/7 support when you need it
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-border">
                                    <p className="text-sm font-semibold text-destructive">
                                        Result: Strategic blind spots and costly mistakes
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Execution Scarcity */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <GlassCard hover glow className="h-full">
                            <div className="text-center p-6">
                                <motion.div
                                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6"
                                    initial={{ scale: 0, rotate: 180 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                >
                                    <Zap className="w-10 h-10 text-accent" />
                                </motion.div>

                                <h3 className="text-2xl font-bold mb-4">Execution Scarcity</h3>

                                <div className="space-y-4 text-left">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Hiring skilled team members is expensive
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Time wasted on repetitive tasks
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Manual processes that don't scale
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                        <p className="text-muted-foreground">
                                            Bottlenecks in every workflow
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-border">
                                    <p className="text-sm font-semibold text-destructive">
                                        Result: Burnout and stagnant growth
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Solution Teaser */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <div className="inline-block glass-strong rounded-premium px-8 py-6 shadow-premium-lg">
                        <p className="text-2xl font-bold text-gradient mb-2">
                            What if you could solve both?
                        </p>
                        <p className="text-muted-foreground">
                            AI that thinks like a CEO and executes like a team
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
