import React, { useRef, useState, MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    strength?: number;
}

/**
 * MagneticButton - A button that magnetically attracts to the cursor
 * Respects prefers-reduced-motion
 */
export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
    ({ children, className, strength = 0.3, ...props }, ref) => {
        const shouldReduceMotion = useReducedMotion();
        const buttonRef = useRef<HTMLButtonElement>(null);
        const [isHovered, setIsHovered] = useState(false);

        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const springConfig = { damping: 20, stiffness: 300 };
        const springX = useSpring(x, springConfig);
        const springY = useSpring(y, springConfig);

        const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
            if (shouldReduceMotion || !buttonRef.current) return;

            const rect = buttonRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const distanceX = (e.clientX - centerX) * strength;
            const distanceY = (e.clientY - centerY) * strength;

            x.set(distanceX);
            y.set(distanceY);
        };

        const handleMouseLeave = () => {
            setIsHovered(false);
            x.set(0);
            y.set(0);
        };

        const handleMouseEnter = () => {
            setIsHovered(true);
        };

        return (
            <motion.button
                ref={(node) => {
                    buttonRef.current = node;
                    if (typeof ref === "function") {
                        ref(node);
                    } else if (ref) {
                        ref.current = node;
                    }
                }}
                className={cn("relative", className)}
                style={
                    shouldReduceMotion
                        ? {}
                        : {
                            x: springX,
                            y: springY,
                        }
                }
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={handleMouseEnter}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                transition={{ duration: 0.2 }}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

MagneticButton.displayName = "MagneticButton";
