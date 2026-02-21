import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const experiences = [
    {
        role: "WordPress Developer Intern",
        company: "JB Soft System",
        duration: "30_DAYS",
        points: [
            "WordPress site customization",
            "UI optimization and performance tuning",
            "Deployment assistance and configuration"
        ]
    }
];

const achievements = [
    {
        title: "Finalist — Gentrix Hackathon",
        icon: "🏆",
        color: "from-yellow-500/20 to-orange-500/20",
        borderColor: "border-yellow-500/30"
    },
    {
        title: "First Prize — Ciper Clash Problem Solving",
        icon: "🥇",
        color: "from-cyber-blue/20 to-blue-500/20",
        borderColor: "border-cyber-blue/30"
    },
    {
        title: "300+ LeetCode Problems Solved",
        icon: "💻",
        color: "from-green-500/20 to-emerald-500/20",
        borderColor: "border-green-500/30"
    }
];

export default function Experience() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yLeft = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const yRight = useTransform(scrollYProgress, [0, 1], [150, -150]);

    // Smooth spring for 3D rotations based on scroll
    const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20]), { stiffness: 100, damping: 30 });
    const rotateY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 10]), { stiffness: 100, damping: 30 });

    return (
        <section ref={containerRef} className="py-32 px-4 md:px-12 bg-cyber-black relative overflow-hidden [perspective:1000px]">
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-16 relative z-10">

                {/* Left Side: Experience */}
                <motion.div style={{ y: yLeft, rotateX, rotateY }} className="transform-gpu [transform-style:preserve-3d]">
                    <div className="flex items-center gap-4 mb-12">
                        <motion.div
                            className="w-12 h-12 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center text-cyber-purple"
                            animate={{ rotateZ: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                        </motion.div>
                        <h2 className="text-3xl font-mono text-white tracking-widest uppercase">Experience</h2>
                    </div>

                    <div className="space-y-8 relative">
                        {/* Timeline Line */}
                        <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-purple via-cyber-blue to-transparent opacity-30" />

                        {experiences.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -50, translateZ: -100 }}
                                whileInView={{ opacity: 1, x: 0, translateZ: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                                whileHover={{ scale: 1.02, translateZ: 20 }}
                                className="relative pl-16 group [transform-style:preserve-3d]"
                            >
                                {/* Timeline Node */}
                                <motion.div
                                    className="absolute left-[21px] top-6 w-3 h-3 rounded-full bg-cyber-purple shadow-[0_0_10px_#9d4edd]"
                                    whileHover={{ scale: 1.5 }}
                                />

                                <div className="glass-panel p-8 border border-white/5 hover:border-cyber-purple/50 transition-all duration-500 relative overflow-hidden">
                                    {/* Shimmer */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                                    <div className="absolute top-0 right-0 px-4 py-2 bg-cyber-purple/10 border-b border-l border-cyber-purple/20 font-mono text-[10px] text-cyber-purple tracking-widest rounded-bl-lg">
                                        {exp.duration}
                                    </div>

                                    <h3 className="text-2xl font-sans font-bold text-white mb-2">{exp.role}</h3>
                                    <div className="font-mono text-sm text-cyber-blue mb-6">{exp.company}</div>

                                    <ul className="space-y-4">
                                        {exp.points.map((point, i) => (
                                            <li key={i} className="flex gap-4 items-start font-sans text-gray-400 group/point">
                                                <span className="text-cyber-purple/50 group-hover/point:text-cyber-purple tracking-widest transition-colors mt-1">▹</span>
                                                <span className="group-hover/point:text-gray-200 transition-colors leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side: Polished Achievements */}
                <motion.div style={{ y: yRight, rotateX, rotateY: useTransform(rotateY, v => -v) }} className="transform-gpu [transform-style:preserve-3d]">
                    <div className="flex items-center gap-4 mb-12">
                        <motion.div
                            className="w-12 h-12 rounded-lg bg-cyber-pink/10 border border-cyber-pink/30 flex items-center justify-center text-cyber-pink"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 15l-3 3-5-5 5-5 3 3 5-5 5 5-5 5-3-3" /><path d="M2 12l5-5" /></svg>
                        </motion.div>
                        <h2 className="text-3xl font-mono text-white tracking-widest uppercase">Achievements</h2>
                    </div>

                    <div className="grid gap-6">
                        {achievements.map((ach, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8, rotateX: -30 }}
                                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: idx * 0.15, type: "spring", bounce: 0.5 }}
                                whileHover={{ scale: 1.05, translateZ: 30, rotateX: 5, rotateY: -5 }}
                                className={`relative p-1 rounded-xl bg-gradient-to-r ${ach.color} [transform-style:preserve-3d] cursor-default group`}
                            >
                                <div className={`h-full w-full bg-[#0d0d18] rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 border ${ach.borderColor} relative overflow-hidden transition-all duration-300 group-hover:bg-[#0d0d18]/80`}>

                                    {/* Icon Container */}
                                    <motion.div
                                        className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl flex-shrink-0 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]"
                                        whileHover={{ rotateY: 180 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        {ach.icon}
                                    </motion.div>

                                    {/* Content */}
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-2 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            VERIFIED_RECORD
                                        </div>
                                        <h3 className="text-lg md:text-xl font-sans font-bold text-white leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                            {ach.title}
                                        </h3>
                                    </div>

                                    {/* Scanline hover effect */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scanline pointer-events-none" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
