import { motion } from "framer-motion";
import { AlertCircle, TrendingDown } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedHeadline, AnimatedText } from "@/components/ui/animated-text";
import { cn } from "@/lib/utils";

interface FoundersDilemmaProps {
    className?: string;
}

export function FoundersDilemma({ className }: FoundersDilemmaProps) {
    return (
        <section className={cn("py-20 px-4", className)}>
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <AnimatedHeadline
                        text="The Founder's Dilemma"
                        size="lg"
                        className="mb-6"
                    />
                    <AnimatedText
                        text="You have the vision. You have the drive. But something's missing."
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Problem 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -40, filter: "grayscale(100%)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "grayscale(0%)" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <GlassCard hover glow className="h-full">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="p-3 rounded-lg bg-destructive/10">
                                        <AlertCircle className="w-6 h-6 text-destructive" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-3">Information Overload</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Endless courses, books, and advice. You know what to do, but translating
                                        knowledge into action feels impossible. The gap between knowing and doing
                                        keeps widening.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Problem 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: 40, filter: "grayscale(100%)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "grayscale(0%)" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <GlassCard hover glow className="h-full">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="p-3 rounded-lg bg-destructive/10">
                                        <TrendingDown className="w-6 h-6 text-destructive" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-3">Execution Bottleneck</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Your time is consumed by tasks that don't move the needle. Strategic thinking
                                        gets buried under operational chaos. You're working IN the business, not ON it.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Key Insight */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <div className="inline-block glass-strong rounded-premium px-8 py-4">
                        <p className="text-lg font-semibold text-gradient">
                            The problem isn't lack of information. It's lack of execution infrastructure.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
