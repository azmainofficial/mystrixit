import React, { useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ThemeProvider } from '../Components/ThemeProvider';
import MainLayout from '../Layouts/MainLayout';
import Showcase3D from '@/Components/Showcase3D';
import CounterSection from '@/Components/CounterSection';
import PricingSection from '@/Components/PricingSection';
import ProjectsSection from '@/Components/ProjectsSection';
import ClientsSection from '@/Components/ClientsSection';
import BoardSection from '@/Components/BoardSection';
import Footer from '@/Components/Footer';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { View, Preload } from '@react-three/drei';
import { CheckCircle2, Shield, Zap, Globe, Cpu, Server, Layout, Smartphone, Cloud, ArrowRight, GraduationCap, Database } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const featureRef = useRef();
    const serviceRef = useRef();

    useEffect(() => {
        gsap.from(featureRef.current, {
            scrollTrigger: {
                trigger: featureRef.current,
                start: "top 80%",
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });

        gsap.from(serviceRef.current, {
            scrollTrigger: {
                trigger: serviceRef.current,
                start: "top 85%",
            },
            opacity: 0,
            duration: 1.2,
            stagger: 0.2
        });
    }, []);

    return (
        <ThemeProvider>
            <Head title="Enterprise Software Solutions | Mystrix IT" />

            <MainLayout>
                {/* Shared 3D Canvas for View Components */}
                <div className="fixed inset-0 pointer-events-none z-[5]">
                    <Canvas eventSource={document.getElementById('root')}>
                        <View.Port />
                        <Preload all />
                    </Canvas>
                </div>

                {/* Official Hero Section */}
                <section className="relative min-h-[100dvh] md:h-[90vh] md:min-h-[700px] flex items-center px-6 md:px-8 lg:px-24 overflow-hidden border-b border-slate-200 dark:border-slate-800 py-20 md:py-0">
                    <Showcase3D />

                    <div className="relative z-5 max-w-4xl w-full">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center gap-3 mb-6 md:mb-8"
                        >
                            <div className="w-8 md:w-12 h-[1px] bg-blue-700"></div>
                            <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-blue-700 dark:text-blue-400">
                                Global Enterprise Standard
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-7xl font-light text-slate-900 dark:text-white leading-[1.1] mb-8 md:mb-10 tracking-tight"
                        >
                            Engineering the next generation of <br />
                            <span className="font-extrabold text-slate-900 dark:text-white">Business Intelligence.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className="text-base md:text-xl text-slate-500 dark:text-slate-400 mb-10 md:mb-14 max-w-xl leading-relaxed font-medium"
                        >
                            Mystrix IT provides scalable software ecosystems, advanced IoT connectivity, and robust ERP solutions for the modern enterprise.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="flex flex-wrap gap-6"
                        >
                            <button className="px-10 py-5 bg-[#0f172a] dark:bg-blue-700 text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-800 dark:hover:bg-blue-600 transition-all rounded-sm shadow-xl">
                                Request Proposal
                            </button>
                            <button className="px-10 py-5 bg-white dark:bg-transparent border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-50 dark:hover:bg-slate-800 transition-all rounded-sm">
                                Core Expertise
                            </button>
                        </motion.div>
                    </div>
                </section>

                <CounterSection />

                {/* Professional Value Section */}
                <section ref={featureRef} className="py-32 px-8 lg:px-24 bg-white dark:bg-slate-950">
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-slate-900 dark:text-white leading-tight">
                                Scalable Architecture. <br />
                                <span className="text-blue-700 dark:text-blue-500 underline decoration-blue-700/30 decoration-8 underline-offset-8">Professional Excellence.</span>
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed text-base font-medium">
                                At Mystrix IT, we build custom software solutions that fit actual business needs, not generic templates. Our automation-first approach lifts repetitive pain points through technology, while our commitment to clean code and quick development cycles ensures efficient, purpose-built solutions for startups, organizations, and entrepreneurs.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                {[
                                    { label: 'Security First', icon: Shield },
                                    { label: '99.9% Uptime', icon: Zap },
                                    { label: 'Global Support', icon: Globe },
                                    { label: 'Tailored UX', icon: Layout }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-colors">
                                            <item.icon size={18} className="text-blue-700 dark:text-blue-400" />
                                        </div>
                                        <span className="text-[12px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-700 to-cyan-500 rounded-sm blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                                <div className="relative bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] h-[400px] flex items-center justify-center overflow-hidden">
                                    <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl p-12 border border-slate-200 dark:border-slate-800 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] text-center relative z-10">
                                        <span className="text-6xl font-black text-blue-700 dark:text-blue-500 mb-4 block">10+</span>
                                        <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Years of Innovation</span>
                                    </div>
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <Cpu size={120} className="text-blue-700" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Structured Services */}
                <section className="py-32 px-8 lg:px-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-20 text-center lg:text-left">
                            <span className="text-blue-700 dark:text-blue-400 font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Service Portfolio</span>
                            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900 dark:text-white">Enterprise Capabilities.</h2>
                        </div>

                        <div ref={serviceRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                            {[
                                { title: 'Custom Software', desc: 'Tailored applications built around your needs — nothing extra, nothing missing.', icon: Server },
                                { title: 'Automation Solutions', desc: 'Automation in every step — reducing manual work via intelligent software systems.', icon: Zap },
                                { title: 'Web & App Development', desc: 'Innovative web applications and mobile apps built with cutting-edge technologies.', icon: Globe },
                                { title: 'Training & Internship', desc: 'Web Design & Development Courses and Internship Programs to cultivate next-gen developers.', icon: GraduationCap },
                                { title: 'IoT Solutions', desc: 'Advanced IoT connectivity solutions for modern enterprises and smart device integration.', icon: Cloud },
                                { title: 'ERP Solutions', desc: 'Robust Enterprise Resource Planning solutions designed for scalability and efficiency.', icon: Database }
                            ].map((service, i) => (
                                <div key={i} className="p-12 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group overflow-hidden relative">
                                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 duration-500">
                                        <service.icon size={80} className="text-blue-700" />
                                    </div>
                                    <div className="w-12 h-12 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 mb-8 rounded-sm group-hover:scale-110 transition-transform">
                                        <service.icon size={20} />
                                    </div>
                                    <h3 className="text-lg font-black mb-6 text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors uppercase tracking-tight">{service.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-10 min-h-[60px]">
                                        {service.desc}
                                    </p>
                                    <Link href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 flex items-center gap-3 transition-all">
                                        View Details <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <PricingSection />

                <ProjectsSection />

                <ClientsSection />

                <BoardSection />

                <Footer />
            </MainLayout>
        </ThemeProvider>
    );
}
