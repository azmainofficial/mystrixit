import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Twitter, Github, Plus, ArrowRight } from 'lucide-react';

const boardMembers = [
    {
        name: "Alexander Vance",
        role: "Chief Executive Officer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
        bio: "Visionary leader with 20+ years in deep tech and autonomous systems engineering. Alexander has pioneered architectural shifts in decentralized computational networks.",
        focus: "Strategic Growth & Global Vision"
    },
    {
        name: "Elena Rodriguez",
        role: "Chief Technology Officer",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
        bio: "Leading quantum computing research and architecting scalable neural networks. Elena's work bridges the gap between high-performance hardware and sentient logic.",
        focus: "Neural Systems & Quantum Architecture"
    },
    {
        name: "Marcus Thorne",
        role: "Chief Design Officer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
        bio: "Pioneer of immersive HMI and futuristic interface paradigms. Marcus believes that the line between human perception and digital reality should be imperceptible.",
        focus: "Experience Design & Human-Machine Interfacing"
    },
    {
        name: "Dr. Sarah Chen",
        role: "Head of AI Research",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop",
        bio: "Stanford alumna specializing in generative architectures and ethical AI systems. Dr. Chen is focused on building models that mirror human-like reasoning safely.",
        focus: "Generative Logic & AI Ethics"
    },
    {
        name: "Jameson Blake",
        role: "VP of Engineering",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop",
        bio: "Hardening production environments and ensuring global infrastructure resilience. Jameson is the architect behind our multi-layered security mesh.",
        focus: "Infrastructure Resilience & Security"
    }
    ,
    {
        name: "Jameson Blake",
        role: "VP of Engineering",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop",
        bio: "Hardening production environments and ensuring global infrastructure resilience. Jameson is the architect behind our multi-layered security mesh.",
        focus: "Infrastructure Resilience & Security"
    }
    ,
    {
        name: "Jameson Blake",
        role: "VP of Engineering",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop",
        bio: "Hardening production environments and ensuring global infrastructure resilience. Jameson is the architect behind our multi-layered security mesh.",
        focus: "Infrastructure Resilience & Security"
    }
];

export default function BoardSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const member = boardMembers[activeIndex];

    return (
        <section className="relative min-h-screen bg-white dark:bg-slate-950 flex flex-col justify-center overflow-hidden py-20 lg:py-32">
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/40 transform -skew-x-12 translate-x-1/4" />
                <div className="absolute top-[20%] left-[-10%] w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-indigo-500/[0.03] blur-[150px] rounded-full animate-pulse" />

                {/* Dynamic Spotlight Reveal Background Text */}
                <div className="absolute bottom-10 right-10 flex flex-col items-end opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                    <span className="text-[15vw] lg:text-[12vw] font-black leading-none uppercase tracking-tighter">Directors</span>
                    <span className="text-[10vw] lg:text-[8vw] font-black leading-none uppercase tracking-tighter italic">Leadership</span>
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

                    {/* Portrait Section (Cinematic Focus) */}
                    <div className="lg:col-span-5 relative order-1 lg:order-1">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] lg:rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] dark:shadow-indigo-500/10 border border-slate-200/50 dark:border-slate-800/50">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndex}
                                    src={member.image}
                                    alt={member.name}
                                    initial={{ opacity: 0, scale: 1.1, x: 20 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, x: -20 }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Inner Shine Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        </div>

                        {/* Interactive Social Float */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute -bottom-10 -right-6 flex flex-col gap-4 p-4 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800"
                        >
                            <button className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all">
                                <Linkedin size={20} />
                            </button>
                            <button className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all">
                                <Twitter size={20} />
                            </button>
                        </motion.div>
                    </div>

                    {/* Editorial Content Section */}
                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-block px-4 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-12 shadow-xl"
                        >
                            Executive Board
                        </motion.div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <h3 className="text-4xl lg:text-5xl font-black text-indigo-600 dark:text-indigo-400 mb-2 tracking-tighter uppercase italic">{member.role}</h3>
                                <h2 className="text-7xl lg:text-9xl font-black text-slate-900 dark:text-white mb-10 tracking-[-0.05em] leading-[0.85]">
                                    {member.name.split(' ')[0]} <br />
                                    <span className="opacity-40">{member.name.split(' ')[1]}</span>
                                </h2>

                                <div className="max-w-xl">
                                    <p className="text-2xl lg:text-3xl font-bold text-slate-500 dark:text-slate-400 mb-12 leading-tight">
                                        "{member.bio}"
                                    </p>

                                    <div className="flex items-center gap-12 border-t border-slate-100 dark:border-slate-800 pt-12">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 text-glow">Primary Focus</span>
                                            <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight">{member.focus}</span>
                                        </div>
                                        <button className="group flex items-center justify-center w-14 h-14 rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:scale-110 transition-transform">
                                            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Thumbnail Navigation Row */}
                <div className="mt-32 flex flex-wrap lg:flex-nowrap items-center gap-6 justify-center lg:justify-start border-t border-slate-100 dark:border-slate-900 pt-16">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mr-8 hidden lg:block">The Visionaries</span>

                    {boardMembers.map((m, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className="group relative"
                        >
                            <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden border-2 transition-all duration-500 
                                ${activeIndex === idx
                                    ? 'border-indigo-600 scale-110 shadow-2xl shadow-indigo-500/20'
                                    : 'border-transparent opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}
                            >
                                <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                            </div>

                            {/* Mini Label Reveal */}
                            <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-black uppercase tracking-widest transition-all duration-300
                                ${activeIndex === idx ? 'opacity-100 translate-y-0 text-indigo-600' : 'opacity-0 translate-y-2 text-slate-400'}`}
                            >
                                {m.name.split(' ')[0]}
                            </div>
                        </button>
                    ))}

                    <div className="hidden lg:flex items-center gap-4 ml-auto border-l border-slate-100 dark:border-slate-800 pl-16">
                        <div className="flex flex-col text-right">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Experts</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white">500+</span>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-950">
                            <Plus size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
