"use client";

import { motion } from "framer-motion";
import { Camera, Video, UserCheck, Heart, Layout, GraduationCap } from "lucide-react";

const services = [
    {
        title: "Wedding Photography",
        description: "Capturing the grand essence and intimate moments of your big day with cinematic precision.",
        icon: Heart,
    },
    {
        title: "Pre-Wedding Shoots",
        description: "Express your love story in exotic locations with our creative and romantic photoshoot sessions.",
        icon: Camera,
    },
    {
        title: "Event Coverage",
        description: "From engagements to birthday celebrations, we ensure every event is documented beautifully.",
        icon: Layout,
    },
    {
        title: "Cinematic Videos",
        description: "High-end cinematic wedding films that let you relive your special moments like a movie.",
        icon: Video,
    },
    {
        title: "Custom Albums",
        description: "Premium handcrafted photo albums and digital galleries for your lifelong memories.",
        icon: UserCheck,
    },
    {
        title: "Drone Coverage",
        description: "Breathtaking aerial shots to add a majestic perspective to your wedding celebrations.",
        icon: GraduationCap, // Closest icon or use a custom one
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorative Text */}
            <div className="absolute top-10 left-10 text-[10vw] font-serif text-charcoal/[0.02] select-none uppercase -z-0">
                Services
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Excellence in Every Frame</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-charcoal">What We Offer</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group p-10 bg-ivory rounded-3xl border border-gold/10 hover:border-gold/30 hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-white transition-colors duration-500 shadow-sm">
                                <service.icon size={30} />
                            </div>
                            <h3 className="text-2xl font-serif text-charcoal mb-4">{service.title}</h3>
                            <p className="text-charcoal/60 leading-relaxed font-light">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
