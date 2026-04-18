"use client";

import { motion } from "framer-motion";

export default function Loader({ onFinish }) {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
            onAnimationComplete={onFinish}
            className="fixed inset-0 z-[200] bg-charcoal flex flex-col items-center justify-center"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col items-center"
            >
                <span className="text-4xl md:text-6xl font-serif font-bold tracking-[0.5em] text-white">
                    CLASSIC
                </span>
                <span className="text-sm md:text-lg tracking-[0.8em] uppercase mt-2 text-gold">
                    Photographer
                </span>

                <div className="mt-8 w-48 h-[1px] bg-white/10 relative overflow-hidden">
                    <motion.div
                        initial={{ left: "-100%" }}
                        animate={{ left: "100%" }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 bottom-0 w-1/2 bg-gold shadow-[0_0_15px_rgba(212,175,55,0.8)]"
                    />
                </div>
            </motion.div>
        </motion.div>
    );
}
