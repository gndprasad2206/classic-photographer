"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const packages = [
    {
        name: "Basic",
        price: "₹45,000",
        features: [
            "1 Day Coverage",
            "Candid Photography",
            "Traditional Video",
            "50 Edited Photos",
            "Digital Gallery",
        ],
        popular: false,
    },
    {
        name: "Standard",
        price: "₹85,000",
        features: [
            "2 Days Coverage",
            "Candid & Traditional Photography",
            "Cinematic Wedding Film",
            "150 Edited Photos",
            "Premium Leather Album",
            "Pre-Wedding Shoot (1 Location)",
        ],
        popular: true,
    },
    {
        name: "Premium",
        price: "₹1,50,000",
        features: [
            "Unlimited Days Coverage",
            "Full Team (4+ Photographers)",
            "4K Cinematic Highlights",
            "All Raw + 300 Edited Photos",
            "2 Designer Albums",
            "Pre-Wedding Shoot (Exotic Locations)",
            "Drone Coverage",
            "Live Streaming",
        ],
        popular: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-ivory">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Our Packages</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-charcoal mb-6">Investment for Memories</h2>
                    <p className="text-charcoal/60 max-w-2xl mx-auto font-light">
                        We offer transparent pricing tailored to your specific needs. Choose a package that best captures your story.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={pkg.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative p-10 rounded-3xl transition-all duration-500 flex flex-col ${pkg.popular
                                    ? "bg-charcoal text-white scale-105 shadow-2xl z-10"
                                    : "bg-white text-charcoal hover:shadow-xl"
                                }`}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gold text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                                <div className="flex items-baseline space-x-1">
                                    <span className={`text-4xl font-bold ${pkg.popular ? "text-gold" : "text-charcoal"}`}>
                                        {pkg.price}
                                    </span>
                                    <span className="text-xs opacity-50 uppercase tracking-widest">Starting</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {pkg.features.map((feature) => (
                                    <li key={feature} className="flex items-start space-x-3 text-sm font-light">
                                        <Check size={18} className="text-gold flex-shrink-0 mt-0.5" />
                                        <span className={pkg.popular ? "text-white/80" : "text-charcoal/70"}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-4 rounded-full font-bold tracking-widest text-xs uppercase transition-all duration-300 ${pkg.popular
                                        ? "bg-gold text-white hover:bg-gold-soft"
                                        : "border border-gold text-gold hover:bg-gold hover:text-white"
                                    }`}
                            >
                                SELECT PACKAGE
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
