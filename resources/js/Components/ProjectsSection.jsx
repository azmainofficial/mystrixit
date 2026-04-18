import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Beaker, Globe, BrainCircuit, ArrowUpRight, Minus } from 'lucide-react';

const projects = [
    {
        id: "01",
        title: "AI Genome Mapping",
        category: "Biotechnology & AI",
        description: "Mapping the human genome using deep learning for early-stage disease detection. Our adaptive neural models identify genetic markers with unprecedented precision, accelerating personalized medicine protocols.",
        image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?auto=format&fit=crop&q=80&w=1200",
        stats: "99.8% Accuracy",
        focus: "Personalized Medicine & Genetic Synthesis"
    },
    {
        id: "02",
        title: "Post-Quantum Cryptography",
        category: "Cybersecurity",
        description: "Developing lattice-based cryptographic algorithms resilient to quantum computing threats. We are hardening global data infrastructure against the next generation of computational decryption attacks.",
        image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1200",
        stats: "64-bit Resilience",
        focus: "Asymmetric Encryption & Data Sovereignty"
    },
    {
        id: "03",
        title: "Neural Architecture Search",
        category: "Machine Learning",
        description: "Automated design of neural networks for optimized server-side processing. By evolving model architectures in real-time, we reduce computational overhead while maximizing sentient response logic.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
        stats: "40% Efficiency Gain",
        focus: "Autonomous Modeling & Synaptic Logic"
    }
];

export default function ProjectsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const project = projects[activeIndex];

    return (
        <section className="relative min-h-screen bg-white dark:bg-slate-950 flex flex-col justify-center overflow-hidden py-32">
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/30 transform skew-x-12 -translate-x-1/4" />

                {/* Massive Background Motif */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] dark:opacity-[0.04] pointer-events-none select-none">
                    <span className="text-[35vw] font-black leading-none uppercase tracking-tighter">PROJECTS</span>
                </div>

                <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-indigo-500/[0.03] blur-[150px] rounded-full animate-pulse" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-24 w-full">
                <div className="flex flex-col mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-8 shadow-xl w-fit"
                    >
                        Research Portfolio
                    </motion.div>

                    <h2 className="text-7xl lg:text-9xl font-black text-slate-900 dark:text-white tracking-[-0.05em] leading-[0.85] uppercase">
                        Lab <br /> <span className="text-indigo-600 dark:text-indigo-400 italic">Archive.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                    {/* Editorial Content Section */}
                    <div className="lg:col-span-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 30 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="text-4xl font-black text-indigo-600/20 dark:text-indigo-400/20 tracking-tighter">{project.id}</span>
                                    <div className="h-[2px] w-12 bg-indigo-600 dark:bg-indigo-400" />
                                    <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">{project.category}</span>
                                </div>

                                <h3 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-none">
                                    {project.title.split(' ').map((word, i) => (
                                        <span key={i} className={i === 0 ? "block" : "text-indigo-600 dark:text-indigo-400"}>
                                            {word}{' '}
                                        </span>
                                    ))}
                                </h3>

                                <div className="max-w-lg">
                                    <p className="text-xl lg:text-2xl font-bold text-slate-500 dark:text-slate-400 mb-12 leading-tight">
                                        "{project.description}"
                                    </p>

                                    <div className="grid grid-cols-2 gap-12 border-t border-slate-100 dark:border-slate-800 pt-12">
                                        <div className="flex flex-col text-glow">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Efficiency Rating</span>
                                            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{project.stats}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Core Objective</span>
                                            <span className="text-sm font-bold text-slate-600 dark:text-slate-400 leading-tight">{project.focus}</span>
                                        </div>
                                    </div>

                                    <button className="mt-16 group flex items-center gap-6 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-2xl hover:scale-105 transition-all">
                                        <span className="text-xs font-black uppercase tracking-[0.3em]">Examine Case Study</span>
                                        <div className="w-10 h-10 rounded-full bg-white/10 dark:bg-black/5 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                            <ArrowUpRight size={18} />
                                        </div>
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dramatic Visual Section */}
                    <div className="lg:col-span-6 relative">
                        <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden rounded-[60px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-indigo-500/10 border border-slate-200/50 dark:border-slate-800/50">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndex}
                                    src={project.image}
                                    alt={project.title}
                                    initial={{ opacity: 0, scale: 1.2, rotate: 5 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.8, rotate: -5 }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Inner Shine Cover */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-transparent to-white/10 pointer-events-none" />
                        </div>

                        {/* Interactive Project Indicator */}
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full shadow-2xl flex items-center justify-center">
                            <div className="relative w-24 h-24">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle className="text-slate-100 dark:text-slate-800" strokeWidth="2" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                                    <motion.circle
                                        className="text-indigo-600"
                                        strokeWidth="2"
                                        strokeDasharray="251.2"
                                        animate={{ strokeDashoffset: 251.2 - (251.2 * (activeIndex + 1) / projects.length) }}
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="40" cx="50" cy="50"
                                        strokeLinecap="round"
                                        transform="rotate(-90 50 50)"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{activeIndex + 1}/{projects.length}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Index Thumbnail Navigation */}
                <div className="mt-40 flex flex-wrap lg:flex-nowrap items-center gap-8 border-t border-slate-100 dark:border-slate-800 pt-16">
                    <span className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400 mr-12 hidden md:block">Select Archive</span>

                    <div className="flex flex-wrap gap-8 items-center justify-center w-full md:w-auto">
                        {projects.map((p, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveIndex(idx)}
                                className="group flex items-center gap-6"
                            >
                                <div className={`relative w-24 h-16 rounded-2xl overflow-hidden border-2 transition-all duration-500
                                    ${activeIndex === idx
                                        ? 'border-indigo-600 scale-110 shadow-2xl shadow-indigo-500/10'
                                        : 'border-transparent opacity-30 grayscale hover:opacity-100 hover:grayscale-0'}`}
                                >
                                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${activeIndex === idx ? 'text-indigo-600' : 'text-slate-400'}`}>0{idx + 1}</span>
                                    <span className={`text-[11px] font-bold uppercase tracking-tight transition-colors ${activeIndex === idx ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{p.title}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-12 ml-auto">
                        <div className="flex flex-col text-right">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Innovation Labs</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white italic tracking-tighter underline decoration-indigo-500 decoration-4">50+ Projects.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
