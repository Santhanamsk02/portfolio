import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

/* ═══════════════════════════════════════════
   CDN ICON URLS — devicon / skillicons
   ═══════════════════════════════════════════ */
const allSkills = [
    { name: "Python", category: "Language", level: 80, color: "#3776AB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "Java", category: "Language", level: 80, color: "#EA2D2E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "JavaScript", category: "Language", level: 75, color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "React", category: "Framework", level: 85, color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Django", category: "Framework", level: 75, color: "#092E20", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
    { name: "FastAPI", category: "Framework", level: 70, color: "#009688", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
    { name: "GSAP", category: "Framework", level: 80, color: "#88CE02", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "Bootstrap", category: "Framework", level: 85, color: "#7952B3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
    { name: "Tailwind", category: "Framework", level: 90, color: "#38bdf8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "MongoDB", category: "Database", level: 75, color: "#47A248", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
    { name: "MySQL", category: "Database", level: 70, color: "#4479A1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    { name: "Firebase", category: "Database", level: 80, color: "#FFCA28", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
    { name: "Google Cloud", category: "Cloud", level: 65, color: "#4285F4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
    { name: "Vercel", category: "Cloud", level: 80, color: "#ffffff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
    { name: "Git", category: "Tool", level: 85, color: "#F05032", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
    { name: "Postman", category: "Tool", level: 80, color: "#FF6C37", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
    { name: "Docker", category: "Tool", level: 60, color: "#2496ED", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "VS Code", category: "Tool", level: 95, color: "#007ACC", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
    { name: "Anaconda", category: "Tool", level: 75, color: "#44A833", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/anaconda/anaconda-original.svg" },
    { name: "Figma", category: "Tool", level: 65, color: "#F24E1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    { name: "Node.js", category: "Framework", level: 70, color: "#339933", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "HTML5", category: "Language", level: 95, color: "#E34F26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
    { name: "CSS3", category: "Language", level: 90, color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
];

const categories = ["All", "Language", "Framework", "Database", "Cloud", "Tool"];

/* ═══════════════════════════════════════════
   FLOATING SKILL ICON CARD
   ═══════════════════════════════════════════ */
const SkillIcon = ({ skill, index, isInView }) => {
    // Each card gets unique float parameters
    const floatY = 6 + (index % 5) * 2;
    const floatDur = 3 + (index % 4) * 0.6;
    const floatDelay = (index % 8) * 0.3;

    // 3D burst-out: start from center, scale 0, rotate, spread out
    const burstVariants = {
        hidden: {
            opacity: 0,
            scale: 0,
            rotateX: 90,
            rotateY: Math.random() * 180 - 90,
            rotateZ: Math.random() * 60 - 30,
            x: 0,
            y: 80,
            filter: "blur(10px)",
        },
        visible: {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.8,
                delay: index * 0.04,
                type: "spring",
                bounce: 0.4,
                stiffness: 120,
            },
        },
    };

    return (
        <motion.div
            variants={burstVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="group relative"
            style={{ perspective: "1000px" }}
        >
            <motion.div
                animate={isInView ? { y: [-floatY, floatY, -floatY] } : {}}
                transition={{ duration: floatDur, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
                whileHover={{ scale: 1.18, y: -12, zIndex: 50 }}
                className="flex flex-col items-center gap-3 p-4 md:p-5 rounded-xl border border-white/5 bg-[#0d0d18] backdrop-blur-sm cursor-default relative overflow-hidden transition-all duration-300"
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 25px ${skill.color}50, 0 0 60px ${skill.color}20, inset 0 0 20px ${skill.color}10`;
                    e.currentTarget.style.borderColor = `${skill.color}70`;
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                }}
            >
                {/* CDN Icon — crisp quality */}
                <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_var(--glow)]"
                    style={{ "--glow": skill.color }}
                >
                    <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                    />
                </div>

                {/* Name */}
                <span className="font-mono text-[10px] md:text-xs text-gray-400 group-hover:text-white transition-colors text-center leading-tight">
                    {skill.name}
                </span>

                {/* Level bar */}
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: 0.5 + index * 0.04 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color, boxShadow: `0 0 8px ${skill.color}` }}
                    />
                </div>

                {/* Level tooltip on hover */}
                <div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-cyber-black border font-mono text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity z-50"
                    style={{ borderColor: skill.color, color: skill.color }}
                >
                    {skill.level}%
                </div>

                {/* Shimmer */}
                <div className="absolute -inset-[200%] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full duration-[1.5s] transition-transform pointer-events-none" />
            </motion.div>
        </motion.div>
    );
};

/* ═══════════════════════════════════════════
   MAIN SKILLS COMPONENT
   ═══════════════════════════════════════════ */
export default function Skills() {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const isInView = useInView(gridRef, { once: true, margin: "-100px" });
    const [activeFilter, setActiveFilter] = React.useState("All");
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

    const filtered = activeFilter === "All"
        ? allSkills
        : allSkills.filter(s => s.category === activeFilter);

    return (
        <section ref={sectionRef} className="py-24 px-4 md:px-12 relative overflow-hidden bg-cyber-black min-h-screen">
            {/* Background blobs */}
            <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [80, -80]) }}
                className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-cyber-blue/5 rounded-full blur-[120px] -z-10"
            />
            <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [-60, 60]) }}
                className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[120px] -z-10"
            />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center gap-4 mb-8"
                >
                    <h2 className="text-3xl md:text-5xl font-mono text-white glitch-text uppercase tracking-tighter">
                        Tech_Stack_Matrix
                    </h2>
                    <motion.div
                        className="h-[2px] flex-grow bg-gradient-to-r from-cyber-purple/50 to-transparent"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ transformOrigin: "left" }}
                    />
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="flex flex-wrap gap-3 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {categories.map((cat) => (
                        <motion.button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 font-mono text-xs uppercase tracking-widest rounded border transition-all duration-300 ${activeFilter === cat
                                ? "bg-cyber-blue/20 border-cyber-blue text-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                                : "bg-transparent border-white/10 text-gray-500 hover:border-white/30 hover:text-white"
                                }`}
                        >
                            {cat === "All" ? "ALL_MODULES" : cat.toUpperCase()}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Icon Grid with 3D Burst Animation */}
                <div ref={gridRef}>
                    <motion.div
                        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 md:gap-5"
                    >
                        {filtered.map((skill, idx) => (
                            <SkillIcon key={skill.name} skill={skill} index={idx} isInView={isInView} />
                        ))}
                    </motion.div>
                </div>

                {/* Stats line */}
                <motion.div
                    className="mt-16 flex flex-wrap gap-8 justify-center items-center font-mono text-sm text-gray-500 border-t border-cyber-gray/30 pt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <span><span className="text-cyber-blue font-bold">{allSkills.length}</span> Technologies</span>
                    <span className="text-cyber-gray">|</span>
                    <span><span className="text-cyber-purple font-bold">{allSkills.filter(s => s.category === "Framework").length}</span> Frameworks</span>
                    <span className="text-cyber-gray">|</span>
                    <span><span className="text-cyber-pink font-bold">{allSkills.filter(s => s.level >= 80).length}</span> Advanced Skills</span>
                </motion.div>
            </div>
        </section>
    );
}
