"use client";

import { Camera, Globe, X, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-charcoal text-white py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2 space-y-8">
                        <Link href="/" className="flex flex-col">
                            <span className="text-3xl font-serif font-bold tracking-widest text-white">
                                CLASSIC
                            </span>
                            <span className="text-[12px] tracking-[0.4em] uppercase -mt-1 text-gold">
                                Photographer
                            </span>
                        </Link>
                        <p className="text-white/50 max-w-sm font-light leading-relaxed">
                            We capture the magic of your most important moments with elegance and artistry. Based in Hyderabad, serving clients worldwide.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all duration-300">
                                <Camera size={20} />
                            </a>
                            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all duration-300">
                                <Globe size={20} />
                            </a>
                            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all duration-300">
                                <X size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif mb-8 text-gold">Quick Links</h4>
                        <ul className="space-y-4">
                            {["Home", "About", "Services", "Portfolio", "Pricing", "Contact"].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-sm text-white/50 hover:text-gold transition-colors font-light tracking-wide">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-serif mb-8 text-gold">Contact</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4">
                                <MapPin size={18} className="text-gold mt-1" />
                                <span className="text-sm text-white/50 font-light leading-relaxed">
                                    Kukatpally, Hyderabad,<br />Telangana, India
                                </span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Phone size={18} className="text-gold" />
                                <span className="text-sm text-white/50 font-light">
                                    +91 70223 20317
                                </span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Mail size={18} className="text-gold" />
                                <span className="text-sm text-white/50 font-light">
                                    hello@classicphotographer.in
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
                        © 2024 Classic Photographer. All Rights Reserved.
                    </p>
                    <div className="flex space-x-8">
                        <a href="#" className="text-[10px] text-white/30 uppercase tracking-[0.2em] hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-[10px] text-white/30 uppercase tracking-[0.2em] hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
