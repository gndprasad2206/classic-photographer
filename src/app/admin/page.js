"use client";

import { useState, useEffect } from "react";
import { useContent } from "@/context/ContentContext";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus, Trash2, LayoutDashboard, Image as ImageIcon,
    Settings, LogOut, Save, Camera, Type, Link as LinkIcon
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const {
        heroContent, updateHero,
        portfolio, addPortfolioItem, removePortfolioItem,
        isLoggedIn, logout
    } = useContent();
    const router = useRouter();

    const [activeTab, setActiveTab] = useState("hero");
    const [heroForm, setHeroForm] = useState(heroContent);
    const [newItem, setNewItem] = useState({ category: "Wedding", image: "", title: "" });
    const [saveStatus, setSaveStatus] = useState(null);

    useEffect(() => {
        if (!isLoggedIn) {
            router.push("/admin/login");
        }
    }, [isLoggedIn, router]);

    const handleHeroUpdate = (e) => {
        e.preventDefault();
        updateHero(heroForm);
        setSaveStatus("Hero Updated!");
        setTimeout(() => setSaveStatus(null), 3000);
    };

    const handleAddPortfolio = (e) => {
        e.preventDefault();
        if (!newItem.image || !newItem.title) return;
        addPortfolioItem(newItem);
        setNewItem({ category: "Wedding", image: "", title: "" });
        setSaveStatus("Item Added!");
        setTimeout(() => setSaveStatus(null), 3000);
    };

    if (!isLoggedIn) return null;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-charcoal text-white hidden md:flex flex-col p-8 sticky top-0 h-screen">
                <div className="mb-12">
                    <Link href="/">
                        <span className="text-xl font-serif font-bold tracking-widest block text-white">CLASSIC</span>
                        <span className="text-[8px] tracking-[0.3em] uppercase text-gold block">Admin Portal</span>
                    </Link>
                </div>

                <nav className="flex-grow space-y-2">
                    <button
                        onClick={() => setActiveTab("hero")}
                        className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${activeTab === 'hero' ? 'bg-gold text-charcoal' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}
                    >
                        <Type size={18} />
                        <span className="text-sm font-medium">Hero Section</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("portfolio")}
                        className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${activeTab === 'portfolio' ? 'bg-gold text-charcoal' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}
                    >
                        <ImageIcon size={18} />
                        <span className="text-sm font-medium">Portfolio</span>
                    </button>
                </nav>

                <button
                    onClick={() => { logout(); router.push("/admin/login"); }}
                    className="flex items-center space-x-3 text-red-400 p-3 rounded-xl mt-auto hover:bg-red-400/10 transition-colors"
                >
                    <LogOut size={18} />
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8 md:p-12">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-serif text-charcoal mb-1">
                            {activeTab === 'hero' ? 'Hero Management' : 'Portfolio Management'}
                        </h1>
                        <p className="text-sm text-gray-500">Update your website content instantly.</p>
                    </div>
                    <AnimatePresence>
                        {saveStatus && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2"
                            >
                                <Save size={16} />
                                <span>{saveStatus}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </header>

                {activeTab === 'hero' ? (
                    <section className="max-w-2xl bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                        <form onSubmit={handleHeroUpdate} className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 flex items-center space-x-2">
                                    <Type size={12} />
                                    <span>Headline</span>
                                </label>
                                <input
                                    type="text"
                                    value={heroForm.title}
                                    onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                                    className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold transition-all"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 flex items-center space-x-2">
                                    <Type size={12} />
                                    <span>Tagline</span>
                                </label>
                                <input
                                    type="text"
                                    value={heroForm.tagline}
                                    onChange={(e) => setHeroForm({ ...heroForm, tagline: e.target.value })}
                                    className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold transition-all"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 flex items-center space-x-2">
                                    <LinkIcon size={12} />
                                    <span>Background Image URL</span>
                                </label>
                                <input
                                    type="text"
                                    value={heroForm.bgImage}
                                    onChange={(e) => setHeroForm({ ...heroForm, bgImage: e.target.value })}
                                    className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold transition-all"
                                />
                            </div>

                            <button type="submit" className="w-full bg-charcoal text-white font-bold py-4 rounded-2xl hover:bg-charcoal/90 transition-all flex items-center justify-center space-x-2">
                                <Save size={18} />
                                <span>SAVE CHANGES</span>
                            </button>
                        </form>
                    </section>
                ) : (
                    <div className="space-y-12">
                        {/* Add New Item Form */}
                        <section className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                            <h3 className="text-xl font-serif mb-8 text-charcoal">Add New Masterpiece</h3>
                            <form onSubmit={handleAddPortfolio} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <select
                                    value={newItem.category}
                                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                                    className="bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold"
                                >
                                    <option>Wedding</option>
                                    <option>Pre-Wedding</option>
                                    <option>Events</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={newItem.image}
                                    onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                                    className="md:col-span-1 bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold"
                                />
                                <input
                                    type="text"
                                    placeholder="Shot Title"
                                    value={newItem.title}
                                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                                    className="md:col-span-1 bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-gold"
                                />
                                <button type="submit" className="bg-gold text-charcoal font-bold rounded-2xl hover:bg-gold-soft transition-all h-full">
                                    ADD TO GALLERY
                                </button>
                            </form>
                        </section>

                        {/* Gallery Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {portfolio.map((item) => (
                                <motion.div
                                    layout
                                    key={item.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-sm group border border-gray-100 relative"
                                >
                                    <div className="aspect-[4/5] relative">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="p-4 flex justify-between items-center">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">{item.category}</p>
                                            <p className="text-sm font-serif text-charcoal">{item.title}</p>
                                        </div>
                                        <button
                                            onClick={() => removePortfolioItem(item.id)}
                                            className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
