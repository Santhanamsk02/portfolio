import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const stats = [
    { label: "Problems Solved", value: "300+", color: "#00f0ff" },
    { label: "CGPA", value: "9.01", color: "#9d4edd" },
    { label: "Hackathon", value: "Finalist", color: "#ff003c" },
];

export default function About() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    // Intense 3D Parallax mappings
    const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);
    const yTransform = useTransform(scrollYProgress, [0, 1], [150, -150]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    // Smooth physics
    const smoothRotateX = useSpring(rotateX, { stiffness: 100, damping: 30 });
    const smoothY = useSpring(yTransform, { stiffness: 100, damping: 30 });
    const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 });

    const bgY1 = useTransform(scrollYProgress, [0, 1], [200, -200]);
    const bgY2 = useTransform(scrollYProgress, [0, 1], [-200, 200]);

    return (
        <section ref={sectionRef} className="py-32 px-4 md:px-12 relative overflow-hidden bg-cyber-black min-h-screen flex items-center perspective-[2000px]">
            {/* Animated parallax blobs */}
            <motion.div
                style={{ y: bgY1 }}
                className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyber-purple/15 rounded-full blur-[150px] -z-10"
            />
            <motion.div
                style={{ y: bgY2 }}
                className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyber-blue/10 rounded-full blur-[120px] -z-10"
            />
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            <motion.div
                style={{ rotateX: smoothRotateX, y: smoothY, scale: smoothScale, opacity }}
                className="max-w-7xl mx-auto w-full transform-gpu [transform-style:preserve-3d]"
            >
                <div className="flex flex-col md:flex-row gap-16 items-center">

                    {/* Photo Panel (3D) */}
                    <div className="w-full md:w-1/3 relative group [transform-style:preserve-3d]">
                        <motion.div
                            whileHover={{ rotateY: 10, rotateX: -10, translateZ: 50 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="relative glass-panel p-2 neon-border hover-neon overflow-hidden z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#0d0d18]"
                        >
                            <img
                                src="/Santhanam_image.jpg"
                                alt="Sandhana Krishnan H"
                                className="w-full h-auto object-cover rounded grayscale group-hover:grayscale-0 transition-all duration-700 aspect-[4/5]"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500/0a0a0f/00f0ff?text=SYSTEM_AVATAR'; }}
                            />
                            {/* Overlay data */}
                            <div className="absolute bottom-4 right-4 bg-cyber-black/90 px-3 py-1 font-mono text-xs border border-cyber-blue text-cyber-blue shadow-[0_0_10px_rgba(0,240,255,0.5)]">
                                <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse mr-2" />
                                [STATUS: ONLINE]
                            </div>
                            <div className="absolute top-4 left-4 bg-cyber-black/90 px-3 py-1 font-mono text-xs border border-cyber-purple text-cyber-purple shadow-[0_0_10px_rgba(157,78,221,0.5)]">
                                ID: SKH-2027
                            </div>
                        </motion.div>

                        {/* Geometric depth elements */}
                        <motion.div
                            className="absolute -inset-4 border border-cyber-blue/20 rounded z-0 pointer-events-none"
                            style={{ translateZ: -30 }}
                        />
                        <motion.div
                            className="absolute -inset-8 border border-cyber-purple/10 rounded z-0 pointer-events-none"
                            style={{ translateZ: -60 }}
                        />
                        <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-cyber-pink opacity-60 z-20" style={{ transform: "translateZ(30px)" }} />
                        <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-cyber-pink opacity-60 z-20" style={{ transform: "translateZ(30px)" }} />
                    </div>

                    {/* System Data */}
                    <div className="w-full md:w-2/3 [transform-style:preserve-3d]">
                        <div className="mb-8 flex items-center gap-4" style={{ transform: "translateZ(40px)" }}>
                            <div className="h-[2px] w-12 bg-cyber-blue shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
                            <h2 className="text-4xl md:text-5xl font-mono text-white glitch-text drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] uppercase">SYSTEM_PROFILE</h2>
                        </div>

                        <div className="glass-panel p-8 md:p-10 mb-10 relative overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-[#0d0d18]/80 backdrop-blur-md" style={{ transform: "translateZ(20px)" }}>
                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-pink" />
                            <p className="font-sans text-gray-300 leading-relaxed text-lg mb-6">
                                I began my coding journey in my first year of engineering, driven by curiosity and eagerness to build impactful digital systems. <span className="text-cyber-blue font-mono font-bold">Python</span> formed the core foundation of my technical growth.
                            </p>
                            <p className="font-sans text-gray-300 leading-relaxed text-lg">
                                As a <span className="text-cyber-pink font-mono font-bold">Full Stack Developer</span> and AI enthusiast, I design end-to-end applications — from immersive animated frontends to high-performance backend APIs. I specialize in combining <span className="text-cyber-purple font-mono font-bold">user experience</span> with intelligent system logic to create seamless digital realities.
                            </p>
                        </div>

                        {/* Counters (3D staggered) */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 transform-gpu" style={{ transform: "translateZ(50px)" }}>
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.05, translateY: -10, rotateX: 10, translateZ: 20 }}
                                    className="border border-white/5 p-6 rounded-xl bg-[#0d0d18] hover:border-cyber-blue/50 transition-all duration-300 relative overflow-hidden group shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]"
                                >
                                    {/* Shimmer */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-white/5 to-transparent transition-opacity duration-300 pointer-events-none" />

                                    <div className="font-mono text-xs text-gray-500 mb-3 uppercase tracking-widest flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: stat.color }} />
                                        {stat.label}
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold font-mono drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" style={{ color: "white" }}>
                                        {stat.value}
                                    </div>

                                    {/* Scanline hover effect */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scanline pointer-events-none" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
