"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Camera, Globe } from "lucide-react";
import Link from "next/link";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "glass py-3 shadow-lg" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex flex-col items-center">
                    <span className={`text-2xl font-serif font-bold tracking-widest ${scrolled ? "text-charcoal" : "text-white"}`}>
                        CLASSIC
                    </span>
                    <span className={`text-[10px] tracking-[0.3em] uppercase -mt-1 ${scrolled ? "text-gold" : "text-soft-gold"}`}>
                        Photographer
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${scrolled ? "text-charcoal hover:text-gold" : "text-white hover:text-soft-gold"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="tel:07022320317"
                        className={`flex items-center space-x-2 px-5 py-2 rounded-full border transition-all duration-300 ${scrolled
                            ? "border-gold text-gold hover:bg-gold hover:text-white"
                            : "border-white/50 text-white hover:bg-white hover:text-charcoal"
                            }`}
                    >
                        <Phone size={14} />
                        <span className="text-xs font-bold tracking-widest">CALL NOW</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={`md:hidden p-2 ${scrolled ? "text-charcoal" : "text-white"}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-serif tracking-widest text-charcoal"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex space-x-6 pt-4 border-t border-charcoal/10">
                                <Camera size={20} className="text-charcoal hover:text-gold" />
                                <Globe size={20} className="text-charcoal hover:text-gold" />
                                <a href="tel:07022320317" className="text-charcoal ml-auto font-bold tracking-widest">
                                    07022320317
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
