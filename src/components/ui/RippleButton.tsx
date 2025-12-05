import React, { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    rippleColor?: string;
}

interface Ripple {
    x: number;
    y: number;
    id: number;
}

/**
 * RippleButton - Material Design style ripple effect button
 * Respects prefers-reduced-motion
 */
export const RippleButton = React.forwardRef<HTMLButtonElement, RippleButtonProps>(
    ({ children, className, rippleColor = "rgba(255, 255, 255, 0.6)", ...props }, ref) => {
        const shouldReduceMotion = useReducedMotion();
        const [ripples, setRipples] = useState<Ripple[]>([]);

        const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
            if (shouldReduceMotion) {
                props.onClick?.(e);
                return;
            }

            const button = e.currentTarget;
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const newRipple: Ripple = {
                x,
                y,
                id: Date.now(),
            };

            setRipples((prev) => [...prev, newRipple]);

            // Remove ripple after animation
            setTimeout(() => {
                setRipples((prev) => prev.filter((ripple) => ripple.id !== newRipple.id));
            }, 600);

            props.onClick?.(e);
        };

        return (
            <motion.button
                ref={ref}
                className={cn("relative overflow-hidden", className)}
                onClick={handleClick}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                {...props}
            >
                {children}

                {!shouldReduceMotion && (
                    <AnimatePresence>
                        {ripples.map((ripple) => (
                            <motion.span
                                key={ripple.id}
                                className="absolute rounded-full pointer-events-none"
                                style={{
                                    left: ripple.x,
                                    top: ripple.y,
                                    backgroundColor: rippleColor,
                                }}
                                initial={{ width: 0, height: 0, opacity: 0.5, x: "-50%", y: "-50%" }}
                                animate={{ width: 500, height: 500, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                            />
                        ))}
                    </AnimatePresence>
                )}
            </motion.button>
        );
    }
);

RippleButton.displayName = "RippleButton";
