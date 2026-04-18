"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    {
        name: "Suresh Reddy",
        date: "2 months ago",
        rating: 4,
        text: "Classic Photographer did an amazing job for my brother's wedding. The team was professional and the cinematic video was outstanding. Highly recommended!",
    },
    {
        name: "Ananya Rao",
        date: "6 months ago",
        rating: 4,
        text: "Good experience overall. The pre-wedding shoot was very creative. A bit of a delay in album delivery but the quality was worth it.",
    },
];

export default function Reviews() {
    return (
        <section id="reviews" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
                    <div className="text-center md:text-left">
                        <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Kind Words</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-charcoal">Customer Reviews</h2>
                    </div>

                    <div className="glass p-8 rounded-3xl flex flex-col items-center">
                        <div className="flex items-center space-x-1 mb-2">
                            {[1, 2, 3].map((i) => (
                                <Star key={i} size={24} className="fill-gold text-gold" />
                            ))}
                            <Star size={24} className="fill-gold/50 text-gold/50" />
                            <Star size={24} className="text-gold/20" />
                        </div>
                        <span className="text-4xl font-serif text-charcoal font-bold">4.5</span>
                        <span className="text-xs tracking-[0.2em] uppercase text-charcoal/50">Average Rating</span>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.name}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-ivory p-10 rounded-3xl relative overflow-hidden group hover:shadow-xl transition-all duration-500"
                        >
                            <Quote className="absolute -top-4 -right-4 w-24 h-24 text-gold/10 group-hover:text-gold/20 transition-colors" />

                            <div className="flex items-center space-x-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className={i < review.rating ? "fill-gold text-gold" : "text-gold/20"}
                                    />
                                ))}
                            </div>

                            <p className="text-charcoal/80 text-xl font-light italic leading-relaxed mb-8">
                                "{review.text}"
                            </p>

                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-lg font-serif text-charcoal">{review.name}</h4>
                                    <p className="text-xs text-charcoal/40 uppercase tracking-widest">{review.date}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
