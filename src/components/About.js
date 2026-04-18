"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-24 bg-ivory">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="relative aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl z-10">
                        <Image
                            src="/pre-wedding.png"
                            alt="Classic Photographer Team"
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gold rounded-tl-[100px] rounded-br-[100px] -z-0" />
                    <div className="absolute -bottom-8 -right-8 glass p-8 rounded-2xl shadow-xl z-20 hidden md:block">
                        <h3 className="text-4xl font-serif text-gold font-bold">7+</h3>
                        <p className="text-xs tracking-[0.2em] uppercase text-charcoal/60">Years of <br />Excellence</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col space-y-8"
                >
                    <div>
                        <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Our Story</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-charcoal leading-tight">
                            Honoring Your Legacy Through <span className="text-gold italic">Artistic</span> Photography
                        </h2>
                    </div>

                    <p className="text-charcoal/70 text-lg leading-relaxed font-light">
                        Located in the heart of Kukatpally, Hyderabad, Classic Photographer has been capturing the soul of weddings for over 7 years.
                        We believe every couple has a unique story, and our mission is to tell it through cinematic visuals and emotional storytelling.
                    </p>

                    <p className="text-charcoal/70 text-lg leading-relaxed font-light">
                        Our approach combines traditional professionalism with modern creativity, ensuring that every glance, every smile, and every tear is preserved in its most beautiful form.
                        From intimate pre-wedding shoots to grand wedding celebrations, we are dedicated to excellence.
                    </p>

                    <div className="grid grid-cols-2 gap-8 pt-6">
                        <div>
                            <h4 className="font-serif text-xl text-charcoal mb-2">3.5 Rating</h4>
                            <p className="text-sm text-charcoal/50">Trusted by many families in Hyderabad.</p>
                        </div>
                        <div>
                            <h4 className="font-serif text-xl text-charcoal mb-2">Professionalism</h4>
                            <p className="text-sm text-charcoal/50">Highly skilled team with expert equipment.</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <a href="#portfolio" className="inline-flex items-center space-x-2 text-gold font-bold tracking-widest hover:translate-x-2 transition-transform">
                            <span>EXPLORE OUR JOURNEY</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
