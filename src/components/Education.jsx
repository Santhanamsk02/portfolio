import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const certs = [
    { title: "Java", issuer: "SoloLearn", color: "#00f0ff" },
    { title: "JavaScript", issuer: "SoloLearn", color: "#ff003c" },
    { title: "JavaScript", issuer: "Infosys Springboard", color: "#9d4edd" },
];

export default function Education() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} className="py-24 px-4 md:px-12 bg-cyber-black relative overflow-hidden">
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] -z-10 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(255,0,60,0.05), transparent 70%)" }}
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">

                {/* Education Node */}
                <div className="w-full md:w-1/2">
                    <motion.h2
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                        className="text-3xl font-mono text-white mb-12 flex items-center gap-4 border-b border-cyber-gray pb-4"
                    >
                        <motion.div
                            className="w-4 h-4 rounded-sm bg-cyber-blue"
                            animate={{ boxShadow: ["0 0 5px #00f0ff", "0 0 20px #00f0ff", "0 0 5px #00f0ff"] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        ACADEMIC_NODE
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                        whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0, 240, 255, 0.3)" }}
                        className="glass-panel p-8 neon-border shadow-[0_0_30px_rgba(0,240,255,0.1)] relative overflow-hidden group"
                    >
                        <motion.div
                            className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-cyber-blue/20 to-transparent pointer-events-none"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />

                        <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: "100%" } : {}}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-[1px] bg-gradient-to-r from-cyber-blue via-cyber-purple to-transparent mb-6"
                        />

                        <div className="text-sm font-mono text-cyber-blue mb-2">B.Tech — Information Technology</div>
                        <h3 className="text-3xl font-sans text-white mb-2 font-bold tracking-tight">Panimalar Engineering College</h3>

                        <div className="flex gap-6 mt-8 pt-6 border-t border-white/10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="text-xs font-mono text-gray-500 uppercase">Graduation</div>
                                <motion.div className="text-xl font-mono text-cyber-pink font-bold" whileHover={{ scale: 1.1 }}>2027</motion.div>
                            </motion.div>
                            <div className="w-[1px] bg-white/10" />
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.6 }}
                            >
                                <div className="text-xs font-mono text-gray-500 uppercase">CGPA</div>
                                <motion.div className="text-xl font-mono text-cyber-blue font-bold" whileHover={{ scale: 1.1 }}>9.01</motion.div>
                            </motion.div>
                        </div>

                        {/* Shimmer */}
                        <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:translate-x-full duration-[1.5s] transition-transform pointer-events-none" />
                    </motion.div>
                </div>

                {/* Certifications */}
                <div className="w-full md:w-1/2">
                    <motion.h2
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                        className="text-3xl font-mono text-white mb-12 flex items-center gap-4 border-b border-cyber-gray pb-4"
                    >
                        <motion.div
                            className="w-4 h-4 rounded-sm bg-cyber-purple"
                            animate={{ boxShadow: ["0 0 5px #9d4edd", "0 0 20px #9d4edd", "0 0 5px #9d4edd"] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        VERIFIED_MODULES
                    </motion.h2>

                    <div className="grid grid-cols-1 gap-6">
                        {certs.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 60, rotateY: 10 }}
                                animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                                transition={{ delay: 0.3 + idx * 0.15, type: "spring", bounce: 0.3 }}
                                whileHover={{ x: 10, scale: 1.02, boxShadow: `0 0 25px -5px ${cert.color}50` }}
                                className="glass-panel p-5 flex justify-between items-center group cursor-default transition-all border border-transparent hover:border-opacity-30"
                                style={{ "--hover-color": cert.color }}
                            >
                                <div>
                                    <div className="font-mono text-white group-hover:text-cyber-blue transition-colors text-lg">{cert.title}</div>
                                    <div className="text-xs font-sans text-gray-500 uppercase tracking-wider mt-1">{cert.issuer}</div>
                                </div>
                                <motion.div
                                    style={{ color: cert.color }}
                                    whileHover={{ rotate: 360, scale: 1.3 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <path d="M22 4L12 14.01l-3-3" />
                                    </svg>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
