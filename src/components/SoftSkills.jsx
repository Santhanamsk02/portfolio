import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ═══════════════════════════════════════════
   SOFT SKILLS DATA
   ═══════════════════════════════════════════ */
const softSkills = [
    { name: "Communication", level: 85, icon: "" },
    { name: "Teamwork", level: 90, icon: "" },
    { name: "Problem Solving", level: 95, icon: "" },
    { name: "Time Management", level: 80, icon: "" },
    { name: "Logical Thinking", level: 90, icon: "" },
    { name: "Leadership", level: 75, icon: "" },
];

/* ═══════════════════════════════════════════
   LANGUAGES KNOWN DATA
   ═══════════════════════════════════════════ */
const languages = [
    { name: "Tamil", level: 100, proficiency: "Native", color: "#FFCA28" },
    { name: "English", level: 70, proficiency: "Basic Communication", color: "#00f0ff" },
];

/* ═══════════════════════════════════════════
   SOFT SKILL BAR
   ═══════════════════════════════════════════ */
const SoftSkillBar = ({ skill, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ x: 6, transition: { duration: 0.2 } }}
        className="flex items-center gap-4 p-4 rounded-lg border border-white/5 bg-[#0d0d18] hover:border-cyber-purple/40 transition-all group cursor-default"
    >
        <span className="text-2xl w-8 flex-shrink-0 group-hover:scale-125 transition-transform">
            {skill.icon}
        </span>
        <div className="flex-grow">
            <div className="flex justify-between mb-2">
                <span className="font-mono text-sm text-gray-300 group-hover:text-white transition-colors">
                    {skill.name}
                </span>
                <span className="font-mono text-xs text-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity">
                    {skill.level}%
                </span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="h-full rounded-full bg-gradient-to-r from-cyber-purple via-cyber-blue to-cyber-purple"
                    style={{ boxShadow: "0 0 10px rgba(157,78,221,0.5)" }}
                />
            </div>
        </div>
    </motion.div>
);

/* ═══════════════════════════════════════════
   LANGUAGE BAR
   ═══════════════════════════════════════════ */
const LanguageBar = ({ lang, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{ x: -6, transition: { duration: 0.2 } }}
        className="p-5 rounded-lg border border-white/5 bg-[#0d0d18] hover:border-opacity-30 transition-all group cursor-default"
        style={{ "--hover-border": lang.color }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${lang.color}40`; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}
    >
        <div className="flex justify-between items-center mb-3">
            <span className="font-sans text-lg text-white font-bold">{lang.name}</span>
            <span className="font-mono text-xs px-3 py-1 rounded-full border" style={{ color: lang.color, borderColor: `${lang.color}50`, backgroundColor: `${lang.color}10` }}>
                {lang.proficiency}
            </span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: `${lang.level}%` } : { width: 0 }}
                transition={{ duration: 1.4, delay: 0.3 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="h-full rounded-full"
                style={{
                    background: `linear-gradient(90deg, ${lang.color}60, ${lang.color})`,
                    boxShadow: `0 0 12px ${lang.color}60`,
                }}
            />
        </div>
    </motion.div>
);

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */
export default function SoftSkills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} className="py-24 px-4 md:px-12 bg-cyber-black relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* ═══ SOFT SKILLS ═══ */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                            className="text-2xl md:text-3xl font-mono text-white mb-8 flex items-center gap-3"
                        >
                            <motion.span
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="text-2xl"
                            >
                                ✨
                            </motion.span>
                            Soft Skills
                        </motion.h2>

                        <div className="space-y-3">
                            {softSkills.map((skill, idx) => (
                                <SoftSkillBar key={idx} skill={skill} index={idx} isInView={isInView} />
                            ))}
                        </div>
                    </div>

                    {/* ═══ LANGUAGES KNOWN ═══ */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: 40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                            className="text-2xl md:text-3xl font-mono text-white mb-8 flex items-center gap-3"
                        >
                            <motion.span
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="text-2xl"
                            >
                                🌐
                            </motion.span>
                            Languages Known
                        </motion.h2>

                        <div className="space-y-4">
                            {languages.map((lang, idx) => (
                                <LanguageBar key={idx} lang={lang} index={idx} isInView={isInView} />
                            ))}
                        </div>

                        {/* Fun stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.8 }}
                            className="mt-8 p-4 rounded-lg border border-cyber-gray/20 bg-[#0d0d18]/50"
                        >
                            <div className="font-mono text-xs text-gray-500 mb-2">COMMUNICATION_STATUS</div>
                            <div className="flex items-center gap-3">
                                <motion.div
                                    className="w-3 h-3 rounded-full bg-green-400"
                                    animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <span className="font-sans text-gray-300">
                                    Ready to collaborate in <span className="text-cyber-blue">Tamil</span> & <span className="text-cyber-blue">English</span>
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
