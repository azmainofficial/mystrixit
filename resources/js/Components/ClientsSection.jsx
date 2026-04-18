import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const clients = [
    { name: "TechNova", logo: "https://cdn.worldvectorlogo.com/logos/google-2015.svg" },
    { name: "Aria Systems", logo: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg" },
    { name: "Nexith", logo: "https://cdn.worldvectorlogo.com/logos/apple-11.svg" },
    { name: "Quantum", logo: "https://cdn.worldvectorlogo.com/logos/tesla-9.svg" },
    { name: "Stellar", logo: "https://cdn.worldvectorlogo.com/logos/amazon-2.svg" },
    { name: "Vertex", logo: "https://cdn.worldvectorlogo.com/logos/facebook-3.svg" },
    { name: "Nebula", logo: "https://cdn.worldvectorlogo.com/logos/twitter-6.svg" },
    { name: "Apex", logo: "https://cdn.worldvectorlogo.com/logos/netflix-3.svg" },
];

const ClientCard = ({ client }) => {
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
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
            }}
            className="flex-shrink-0 w-48 h-24 mx-4 flex items-center justify-center rounded-2xl bg-white/5 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200/20 dark:border-slate-800/20 group transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10"
        >
            <div className="relative w-full h-full flex items-center justify-center p-6 transition-all duration-500 group-hover:scale-110" style={{ transform: "translateZ(30px)" }}>
                <img
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain filter grayscale dark:invert opacity-40 group-hover:grayscale-0 dark:group-hover:invert-0 group-hover:opacity-100 transition-all duration-500"
                />
            </div>
        </motion.div>
    );
};

const MarqueeRow = ({ direction = "left", items }) => {
    const marqueeVariant = {
        animate: {
            x: direction === "left" ? [0, -1032] : [-1032, 0],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <div className="flex overflow-hidden py-12">
            <motion.div
                className="flex"
                variants={marqueeVariant}
                animate="animate"
            >
                {[...items, ...items].map((client, index) => (
                    <ClientCard key={index} client={client} />
                ))}
            </motion.div>
        </div>
    );
};

export default function ClientsSection() {
    return (
        <section className="relative py-32 bg-slate-50 dark:bg-slate-950 overflow-hidden border-t border-slate-200/50 dark:border-slate-900">
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-indigo-500/[0.02] blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-24 mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter">
                        Our <span className="text-indigo-600 dark:text-indigo-400">Honorable Clients</span>
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-lg max-w-2xl mx-auto leading-tight opacity-60">
                        Trusted by industry leaders worldwide to architect the next generation of digital infrastructure.
                    </p>
                </motion.div>
            </div>

            <div className="relative z-10 w-full">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-20 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-20 pointer-events-none" />

                <MarqueeRow items={clients} direction="left" />
                <MarqueeRow items={clients} direction="right" />
            </div>

            {/* Sub-footer text */}
            <div className="mt-16 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-4 px-6 py-2 border border-slate-200 dark:border-slate-800 rounded-full"
                >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Global Network Partnerships</span>
                </motion.div>
            </div>
        </section>
    );
}
