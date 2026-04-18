"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";
import { useContent } from "@/context/ContentContext";

const categories = ["All", "Wedding", "Pre-Wedding", "Events"];

export default function Portfolio() {
    const { portfolio } = useContent();
    const [filter, setFilter] = useState("All");
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredItems = filter === "All"
        ? portfolio
        : portfolio.filter(item => item.category === filter);

    return (
        <section id="portfolio" className="py-24 bg-ivory">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Our Portfolio</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-charcoal">Visual Stories</h2>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${filter === cat
                                    ? "bg-gold text-white shadow-lg"
                                    : "bg-white text-charcoal hover:bg-gold/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer shadow-lg"
                                onClick={() => setSelectedImage(item)}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-gold text-xs uppercase tracking-widest mb-1">{item.category}</p>
                                            <h3 className="text-white text-xl font-serif">{item.title}</h3>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                                            <Maximize2 size={18} />
                                        </div>
                                    </div>
                                </div>

                                {/* Watermark */}
                                <div className="absolute top-4 right-4 text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold rotate-90 origin-top-right">
                                    Classic Photographer
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-10 right-10 text-white hover:text-gold transition-colors">
                            <X size={40} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl aspect-video md:aspect-[16/10] overflow-hidden rounded-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.image}
                                alt={selectedImage.title}
                                className="w-full h-full object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
