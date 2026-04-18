import React, { Suspense, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import {
    Float,
    MeshDistortMaterial,
    Environment,
    ContactShadows,
    View
} from '@react-three/drei';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const stats = [
    { value: "20+", label: "Projects", color: "#3b82f6", shape: "torus" },
    { value: "10+", label: "Products", color: "#f97316", shape: "box" },
    { value: "15+", label: "Experts", color: "#ec4899", shape: "sphere" },
    { value: "10+", label: "Countries", color: "#0ea5e9", shape: "octahedron" },
    { value: "100+", label: "Happy Clients", color: "#06b6d4", shape: "icosahedron" },
    { value: "5+", label: "Years Experience", color: "#ea580c", shape: "knot" }
];

const Shape = ({ type, color, hovered }) => {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = t * 0.2;
            meshRef.current.rotation.y = t * 0.3;
        }
    });

    const geometry = () => {
        switch (type) {
            case 'torus': return <torusGeometry args={[0.6, 0.2, 16, 100]} />;
            case 'box': return <boxGeometry args={[0.8, 0.8, 0.8]} />;
            case 'sphere': return <sphereGeometry args={[0.6, 32, 32]} />;
            case 'octahedron': return <octahedronGeometry args={[0.7]} />;
            case 'icosahedron': return <icosahedronGeometry args={[0.7]} />;
            case 'knot': return <torusKnotGeometry args={[0.4, 0.15, 100, 16]} />;
            default: return <boxGeometry />;
        }
    };

    return (
        <mesh ref={meshRef}>
            {geometry()}
            <MeshDistortMaterial
                color={color}
                speed={hovered ? 5 : 2}
                distort={hovered ? 0.4 : 0.2}
                metalness={0.9}
                roughness={0.1}
                emissive={color}
                emissiveIntensity={hovered ? 0.5 : 0.1}
            />
        </mesh>
    );
};

const StatCard = ({ stat, index }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
            onMouseEnter={() => setHovered(true)}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="relative group bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col items-center justify-center overflow-hidden transition-all hover:border-blue-500/30 dark:hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-500/5"
        >
            {/* 3D Icon Scene */}
            <div ref={meshRef} className="w-full h-24 mb-4 pointer-events-none">
                <View track={meshRef} className="w-full h-full">
                    <ambientLight intensity={1} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <Shape type={stat.shape} color={stat.color} hovered={hovered} />
                        </Float>
                        <Environment preset="city" />
                    </Suspense>
                </View>
            </div>

            {/* Stat Text */}
            <div style={{ transform: "translateZ(30px)" }} className="text-center relative z-10">
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
                    {stat.value}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
                    {stat.label}
                </p>
            </div>

            {/* Shining Glint Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <motion.div
                    animate={{ x: ['-100%', '200%'], y: ['-100%', '200%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 dark:via-blue-400/10 to-transparent w-[60%] h-[300%] rotate-45 -translate-y-1/2"
                />
            </div>
        </motion.div>
    );
};

export default function CounterSection() {
    return (
        <section className="relative py-32 px-8 lg:px-24 bg-white dark:bg-slate-950 overflow-hidden border-y border-slate-100 dark:border-slate-900">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.1] mix-blend-multiply dark:mix-blend-overlay" />

                {/* Animated Orbs */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-0 -left-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.15, 0.1] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute bottom-0 -right-24 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full"
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 rounded-full mb-8 shadow-sm"
                >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-700 dark:text-blue-400">
                        Operational Intelligence
                    </span>
                </motion.div>

                <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tighter leading-tight">
                    Metrics <span className="bg-gradient-to-r from-blue-700 to-cyan-600 dark:from-blue-500 dark:to-cyan-400 bg-clip-text text-transparent italic">Matter.</span>
                </h2>

                <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg font-medium max-w-2xl mx-auto leading-relaxed opacity-80">
                    Propelling enterprise growth through precision engineering and scalable digital ecosystems.
                </p>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 px-4 md:px-0">
                {stats.map((stat, index) => (
                    <StatCard key={index} stat={stat} index={index} />
                ))}
            </div>
        </section>
    );
}
