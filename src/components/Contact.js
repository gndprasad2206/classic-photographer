"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col space-y-12"
                    >
                        <div>
                            <span className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-4 block">Get In Touch</span>
                            <h2 className="text-4xl md:text-6xl font-serif text-charcoal mb-6">Let's Create Something <span className="text-gold italic">Timeless</span></h2>
                            <p className="text-charcoal/60 text-lg font-light leading-relaxed">
                                We'd love to hear about your special day. Reach out to us for a consultation or to book your dates.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <a href="tel:07022320317" className="group flex items-center space-x-6">
                                <div className="w-14 h-14 rounded-2xl bg-ivory flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500 shadow-sm">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-charcoal/40 mb-1">Phone Call</p>
                                    <p className="text-xl font-medium text-charcoal">+91 70223 20317</p>
                                </div>
                            </a>

                            <a
                                href="https://wa.me/917022320317"
                                target="_blank"
                                className="group flex items-center space-x-6"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-ivory flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                    <MessageCircle size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-charcoal/40 mb-1">WhatsApp Chat</p>
                                    <p className="text-xl font-medium text-charcoal">Chat With Us</p>
                                </div>
                            </a>

                            <div className="group flex items-center space-x-6">
                                <div className="w-14 h-14 rounded-2xl bg-ivory flex items-center justify-center text-gold shadow-sm">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-charcoal/40 mb-1">Location</p>
                                    <p className="text-lg font-medium text-charcoal">Kukatpally, Hyderabad</p>
                                </div>
                            </div>

                            <div className="group flex items-center space-x-6">
                                <div className="w-14 h-14 rounded-2xl bg-ivory flex items-center justify-center text-gold shadow-sm">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-charcoal/40 mb-1">Business Hours</p>
                                    <p className="text-lg font-medium text-charcoal">Open until 11:45 PM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-ivory p-10 md:p-14 rounded-[40px] shadow-2xl border border-white/50"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal/50 ml-1">Full Name</label>
                                    <input type="text" className="w-full bg-white border border-charcoal/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors" placeholder="Ex: Rahul Kumar" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal/50 ml-1">Phone Number</label>
                                    <input type="text" className="w-full bg-white border border-charcoal/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors" placeholder="+91 XXXX XXX XXX" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal/50 ml-1">Inquiry Type</label>
                                <select className="w-full bg-white border border-charcoal/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors appearance-none">
                                    <option>Wedding Photography</option>
                                    <option>Pre-Wedding Shoot</option>
                                    <option>Event Coverage</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal/50 ml-1">Message</label>
                                <textarea rows="4" className="w-full bg-white border border-charcoal/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors" placeholder="Tell us about your event details..."></textarea>
                            </div>

                            <button className="w-full py-5 bg-charcoal text-white rounded-2xl font-bold tracking-widest uppercase hover:bg-gold transition-all duration-500 shadow-xl">
                                SEND INQUIRY
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Map Integration (Placeholder for styling) */}
                <div className="mt-24 h-[400px] rounded-[40px] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15222.0620138927!2d78.3813959!3d17.4851214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb910fb9de42b5%3A0xe50604d5526ed5c5!2sKukatpally%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1714123456789!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
