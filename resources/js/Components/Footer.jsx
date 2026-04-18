import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Globe, Smartphone, Server, MapPin, Mail, Phone, ArrowUpRight, Linkedin, Twitter, Github, Instagram } from 'lucide-react';

const ContactCard = ({ icon: Icon, title, content, subContent }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative p-8 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl transition-all duration-500 hover:shadow-indigo-500/10"
        >
            <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/[0.08] dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={24} />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">{title}</h4>
                <p className="text-xl font-black text-slate-900 dark:text-white leading-tight mb-1">{content}</p>
                {subContent && <p className="text-sm font-bold text-slate-500 dark:text-slate-400 opacity-60">{subContent}</p>}
            </div>
            {/* Design Motif */}
            <div className="absolute top-4 right-4 text-indigo-500/5 dark:text-indigo-500/10 rotate-12 pointer-events-none">
                <Icon size={80} strokeWidth={1} />
            </div>
        </motion.div>
    );
};

export default function Footer() {
    return (
        <footer className="relative bg-white dark:bg-slate-950 overflow-hidden pt-20 lg:pt-40 pb-12">
            {/* Cinematic Background - Mirrors Board Section */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-slate-50 dark:bg-slate-900/20 transform skew-y-3 translate-y-1/4" />
                <div className="absolute top-[10%] left-[-5%] w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-indigo-500/[0.02] blur-[150px] rounded-full" />

                {/* Massive Background Motif */}
                <div className="absolute top-20 left-10 opacity-[0.02] dark:opacity-[0.04] pointer-events-none select-none">
                    <span className="text-[20vw] lg:text-[25vw] font-black leading-none uppercase tracking-tighter">MYSTRIX</span>
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24">
                {/* Main Hero Section of Footer */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20 lg:mb-32 items-center">
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-block px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-8 lg:mb-10 shadow-lg shadow-indigo-600/20">
                                Collaboration
                            </span>
                            <h2 className="text-5xl lg:text-9xl font-black text-slate-900 dark:text-white mb-6 lg:mb-8 tracking-[-0.05em] leading-[0.9]">
                                LET'S BUILD THE <br />
                                <span className="text-indigo-600 dark:text-indigo-500 italic">FUTURE.</span>
                            </h2>
                            <p className="text-lg lg:text-3xl font-bold text-slate-500 dark:text-slate-400 max-w-xl leading-tight opacity-70">
                                Architecting resilience through deep tech and uncompromising engineering excellence.
                            </p>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-5">
                        {/* Minimalist Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="p-8 lg:p-12 rounded-[32px] lg:rounded-[40px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl relative"
                        >
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Direct Transmission</h3>
                            <form className="space-y-6">
                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Identity</label>
                                    <input
                                        type="text"
                                        placeholder="Electronic Identity (Name)"
                                        className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all placeholder:opacity-30"
                                    />
                                </div>
                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Mailing Protocol</label>
                                    <input
                                        type="email"
                                        placeholder="address@protocol.net"
                                        className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all placeholder:opacity-30"
                                    />
                                </div>
                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Information</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Project Parameters..."
                                        className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all resize-none placeholder:opacity-30"
                                    ></textarea>
                                </div>
                                <button className="w-full h-16 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black uppercase tracking-[0.3em] text-[11px] rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-all shadow-xl group">
                                    Initiate Contact <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>

                {/* Contact Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20 lg:mb-32">
                    <ContactCard
                        icon={MapPin}
                        title="Command Center"
                        content="Nikunja 2, Dhaka 1229"
                        subContent="Bangladesh Operations HQ"
                    />
                    <ContactCard
                        icon={Phone}
                        title="Voice Uplink"
                        content="+88 01784904901"
                        subContent="Available 24/7 for Critical Support"
                    />
                    <ContactCard
                        icon={Mail}
                        title="Encrypted Mail"
                        content="mystrixit@gmail.com"
                        subContent="Standard Response Time: < 2 Hours"
                    />
                </div>

                {/* Hierarchy and Links Section */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-20 pb-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-16">
                        <div className="md:col-span-2">
                            <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white mb-6 block">
                                MYSTRIX<span className="text-indigo-600">IT.</span>
                            </span>
                            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed opacity-60">
                                Engineering the next generation of digital infrastructure through autonomous systems and decentralized logic.
                            </p>
                        </div>

                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 dark:text-white mb-8">Navigation</h5>
                            <ul className="space-y-4">
                                {['Architecture', 'Research', 'Pricing', 'Leadership'].map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-xs font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 dark:text-white mb-8">Social Mesh</h5>
                            <div className="flex gap-4">
                                {[Linkedin, Twitter, Github, Instagram].map((Icon, idx) => (
                                    <button key={idx} className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-500 transition-all">
                                        <Icon size={18} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                            © 2026 MYSTRIX-IT. ALL RIGHTS RESERVED.
                        </p>
                        <div className="flex gap-8">
                            <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 transition-colors">Privacy Network</a>
                            <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 transition-colors">Systems Protocol</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
