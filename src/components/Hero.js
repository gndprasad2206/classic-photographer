"use client";

import { motion } from "framer-motion";
import { ArrowRight, Camera, Play } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Hero() {
    const { heroContent } = useContent();

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-charcoal">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroContent.bgImage}
                    alt="Luxury Wedding"
                    className="w-full h-full object-cover brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="text-soft-gold tracking-[0.5em] uppercase text-xs md:text-sm font-bold mb-4 block">
                        {heroContent.tagline}
                    </span>
                    <h1 className="text-5xl md:text-8xl text-white font-serif mb-6 leading-tight">
                        {heroContent.title}
                    </h1>
                    <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        {heroContent.subtitle}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-10 py-4 bg-gold text-white rounded-full font-bold tracking-widest text-sm hover:bg-gold-soft transition-colors shadow-xl"
                        >
                            BOOK NOW
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#portfolio"
                            className="px-10 py-4 border border-white text-white rounded-full font-bold tracking-widest text-sm hover:bg-white hover:text-charcoal transition-all"
                        >
                            VIEW PORTFOLIO
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute bottom-10 right-10 hidden lg:flex flex-col items-center justify-center w-24 h-24 rounded-full border border-gold/50 bg-black/30 backdrop-blur-sm"
            >
                <span className="text-gold text-xl font-bold">7+</span>
                <span className="text-white/70 text-[8px] uppercase tracking-tighter">Years Exp</span>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
            </motion.div>
        </section>
    );
}
