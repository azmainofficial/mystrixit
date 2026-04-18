import React, { useState, useRef, Suspense } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, MeshWobbleMaterial, ContactShadows, View, PerspectiveCamera } from '@react-three/drei';
import { Check, ArrowRight, Zap, Code, Shield, ChevronLeft, ChevronRight } from 'lucide-react';

const pricingPlans = [
    {
        name: "Starter Package",
        description: "Essential development for early stage projects",
        monthlyPrice: 999,
        yearlyPrice: 799,
        features: [
            "Platform: Single (Desktop or Mobile)",
            "UI/UX Design: Basic Templates",
            "Backend: Pre-built Solutions",
            "Revisions: 2 Rounds",
            "Support: 3 Months",
            "AI Features: None",
            "API Integrations: Up to 2",
            "Analytics: Basic"
        ],
        icon: <Code className="text-blue-500" />,
        color: "#3b82f6",
        slug: "starter"
    },
    {
        name: "Professional Suite",
        description: "Comprehensive solutions for growing businesses",
        monthlyPrice: 4999,
        yearlyPrice: 3999,
        features: [
            "Platform: Cross-Platform",
            "UI/UX Design: Custom Design",
            "Backend: Custom Development",
            "Revisions: 5 Rounds",
            "Support: 12 Months",
            "AI Features: Basic Integration",
            "API Integrations: Up to 5",
            "Analytics: Advanced"
        ],
        icon: <Zap className="text-cyan-500" />,
        color: "#06b6d4",
        popular: true,
        slug: "pro"
    },
    {
        name: "Enterprise System",
        description: "End-to-end solutions with cutting-edge technology",
        monthlyPrice: 9999,
        yearlyPrice: 7999,
        features: [
            "Platform: Multi-Platform Ecosystem",
            "UI/UX Design: Premium Custom Design",
            "Backend: Scalable Architecture",
            "Revisions: Unlimited",
            "Support: 24/7 Priority",
            "AI Features: Custom AI Models",
            "API Integrations: Unlimited",
            "Analytics: Enterprise + AI Insights"
        ],
        icon: <Shield className="text-indigo-500" />,
        color: "#6366f1",
        slug: "enterprise"
    }
];

const MicroScene = ({ color, hovered }) => {
    const meshRef = useRef();
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
            meshRef.current.rotation.y += 0.01;
        }
    });

    return (
        <mesh ref={meshRef}>
            <octahedronGeometry args={[0.6, 2]} />
            <MeshDistortMaterial
                color={color}
                speed={hovered ? 4 : 1.5}
                distort={hovered ? 0.3 : 0.15}
                metalness={0.9}
                roughness={0.05}
                emissive={color}
                emissiveIntensity={hovered ? 0.4 : 0.05}
            />
        </mesh>
    );
};

const PricingCard = ({ plan, isYearly, active, index, total }) => {
    const viewRef = useRef();
    const [hovered, setHovered] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{
                opacity: active ? 1 : 0.4,
                scale: active ? 1 : 0.85,
                z: active ? 0 : -100,
                x: (index - Math.floor(total / 2)) * 10, // Slight spread
            }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
            onMouseEnter={() => setHovered(true)}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className={`relative flex-shrink-0 w-full max-w-[380px] p-8 rounded-[40px] border transition-all duration-700
                ${active
                    ? 'border-blue-500/30 dark:border-blue-400/20 bg-white dark:bg-slate-900/60 shadow-[0_40px_100px_-20px_rgba(59,130,246,0.15)] ring-1 ring-white/20'
                    : 'border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/30 grayscale-[50%] opacity-50 backdrop-blur-md'}`}
        >
            {plan.popular && (
                <div className="absolute -top-4 right-10 px-4 py-1.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-xl shadow-blue-500/20 flex items-center gap-2 z-20">
                    <Zap size={10} fill="currentColor" /> Recommend
                </div>
            )}

            {/* Micro 3D Icon Overlay */}
            <div ref={viewRef} className="absolute top-8 right-8 w-24 h-24 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
                <View track={viewRef} className="w-full h-full">
                    <PerspectiveCamera makeDefault position={[0, 0, 2]} />
                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <MicroScene color={plan.color} hovered={hovered && active} />
                        </Float>
                        <Environment preset="city" />
                    </Suspense>
                </View>
            </div>

            <div className="relative z-10">
                <div className="mb-8">
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                        {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold max-w-[200px] leading-relaxed">
                        {plan.description}
                    </p>
                </div>

                <div className="mb-10">
                    <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                            ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-slate-400 font-black text-sm uppercase tracking-widest">/mo</span>
                    </div>
                </div>

                <div className="space-y-4 mb-10">
                    {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-500/10 dark:bg-blue-400/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Check size={10} strokeWidth={4} />
                            </div>
                            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                {feature}
                            </span>
                        </div>
                    ))}
                </div>

                <button className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-300 flex items-center justify-center gap-3 group/btn
                    ${active
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:shadow-2xl hover:translate-y-[-2px]'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'}`}>
                    Start Project <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
};

export default function PricingSection() {
    const [isYearly, setIsYearly] = useState(false);
    const [activeIndex, setActiveIndex] = useState(1); // Professional as default

    return (
        <section className="relative py-20 lg:py-40 px-6 lg:px-24 bg-slate-50/50 dark:bg-slate-950 overflow-hidden border-t border-slate-200/50 dark:border-slate-900">
            {/* Professional Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute rotate-[30deg] top-[-10%] left-[-10%] w-[60%] h-[100%] bg-blue-500/[0.03] blur-[150px] rounded-full" />
                <div className="absolute rotate-[-30deg] bottom-[-10%] right-[-10%] w-[60%] h-[100%] bg-indigo-500/[0.03] blur-[150px] rounded-full" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] dark:opacity-[0.05] mix-blend-overlay" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500/[0.05] border border-blue-500/10 rounded-full mb-10 shadow-sm"
                >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-700/80 dark:text-blue-400">
                        Investment Tiers
                    </span>
                </motion.div>

                <h2 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white mb-8 tracking-[-0.04em] leading-[0.9]">
                    Choose Your <span className="inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 bg-clip-text text-transparent italic pb-2">Perfect Plan</span>
                </h2>

                <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-bold max-w-2xl mx-auto leading-tight opacity-60">
                    Precision engineering meets scalable architectural excellence. Select the trajectory for your digital evolution.
                </p>

                {/* Refined Monthly/Yearly Toggle */}
                <div className="mt-16 flex items-center justify-center gap-6">
                    <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${!isYearly ? 'text-blue-600' : 'text-slate-400'}`}>Monthly</span>
                    <button
                        onClick={() => setIsYearly(!isYearly)}
                        className="relative w-20 h-10 bg-slate-200 dark:bg-slate-800 rounded-full p-1.5 transition-shadow hover:shadow-lg"
                    >
                        <motion.div
                            animate={{ x: isYearly ? 40 : 0 }}
                            className="w-7 h-7 bg-white dark:bg-slate-100 rounded-full shadow-md shadow-black/10"
                        />
                    </button>
                    <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${isYearly ? 'text-blue-600' : 'text-slate-400'}`}>Yearly</span>
                        <div className="px-3 py-1 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest rounded-md shadow-lg shadow-emerald-500/20">
                            -20% Tier
                        </div>
                    </div>
                </div>
            </div>

            {/* Interactive 3D Carousel / Slider */}
            <div className="relative z-10 max-w-[1280px] mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-12 px-4">
                    {pricingPlans.map((plan, index) => (
                        <PricingCard
                            key={index}
                            index={index}
                            total={pricingPlans.length}
                            plan={plan}
                            isYearly={isYearly}
                            active={activeIndex === index}
                        />
                    ))}
                </div>

                {/* Mobile/Tablet Controls */}
                <div className="flex md:hidden items-center justify-center gap-8 mt-12">
                    <button
                        onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
                        className={`p-4 rounded-full border transition-all ${activeIndex === 0 ? 'opacity-20' : 'border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'}`}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div className="flex gap-2">
                        {pricingPlans.map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full transition-all ${activeIndex === i ? 'w-8 bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`} />
                        ))}
                    </div>
                    <button
                        onClick={() => setActiveIndex(Math.min(2, activeIndex + 1))}
                        className={`p-4 rounded-full border transition-all ${activeIndex === 2 ? 'opacity-20' : 'border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'}`}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Desktop "Hittable" areas for index switching */}
                <div className="hidden md:block absolute inset-0 pointer-events-none">
                    <div className="flex justify-center gap-12 max-w-[1200px] mx-auto h-full">
                        {pricingPlans.map((_, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className="w-full max-w-[380px] pointer-events-auto cursor-pointer"
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Assurance */}
            <div className="mt-32 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="flex flex-col items-center gap-4"
                >
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em]">Integrated Enterprise Ecosystem</p>
                    <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                        Architecting the future of software with <span className="text-blue-600 dark:text-blue-500">Global Standards</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
