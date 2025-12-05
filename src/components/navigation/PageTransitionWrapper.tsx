import React, { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

interface PageTransitionWrapperProps {
    children: ReactNode;
}

const PageTransitionWrapper = ({ children }: PageTransitionWrapperProps) => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-full"
            >
                {/* Inject location into Routes to ensure correct exit animation */}
                {React.isValidElement(children)
                    ? React.cloneElement(children as React.ReactElement<any>, { location })
                    : children}
            </motion.div>
        </AnimatePresence>
    );
};

export default PageTransitionWrapper;
