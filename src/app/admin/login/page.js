"use client";

import { useState } from "react";
import { useContent } from "@/context/ContentContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useContent();
    const router = useRouter();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            router.push("/admin");
        } else {
            setError("Invalid credentials. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-charcoal flex items-center justify-center p-6 relative overflow-hidden">
            {/* Visual Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-[40px] shadow-2xl relative z-10"
            >
                <div className="text-center mb-12">
                    <Link href="/" className="inline-block mb-8">
                        <span className="text-3xl font-serif font-bold tracking-widest text-white block">CLASSIC</span>
                        <span className="text-[10px] tracking-[0.4em] uppercase text-gold block">Photographer</span>
                    </Link>
                    <h2 className="text-xl font-serif text-white/90">Welcome back</h2>
                    <p className="text-sm text-white/40 mt-2">Sign in to manage your masterpiece</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                                <Mail size={18} />
                            </span>
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                                <Lock size={18} />
                            </span>
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-red-400 text-xs text-center font-medium"
                        >
                            {error}
                        </motion.p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-gold hover:bg-gold-soft text-charcoal font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <span>SIGN IN TO DASHBOARD</span>
                        <ArrowRight size={18} />
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-xs text-white/20">
                        Demo access: admin@classic.com / classic2026
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
