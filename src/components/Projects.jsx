import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const projects = [
    {
        title: "AI-Powered Face Recognition Assessment Platform",
        status: "FEATURED_SYSTEM",
        description: "Full-stack AI-based examination platform preventing malpractice using real-time computer vision and audio analysis.",
        capabilities: ["Face Recognition", "Lip Movement Detection", "Eye Movement Detection", "Object Detection", "Surrounding Noise Detection", "Client-side Python Compiler"],
        stack: ["React", "FastAPI", "MongoDB", "Bootstrap", "Cloudinary", "Firebase"],
        live: "https://pec-sn-assessment.web.app/",
        github: null,
        featured: true,
    },
    {
        title: "GSAP 3D Animated College Website",
        status: "ACTIVE_MODULE",
        description: "Immersive animated college website experience built using advanced frontend animation libraries featuring sliding animations and 3D tilts.",
        capabilities: ["Sliding animations", "Popup transitions", "3D tilt effects", "Smooth scroll animations", "Responsive layout"],
        stack: ["React", "GSAP", "Bootstrap"],
        live: "https://panimalar.vercel.app/",
        github: "https://github.com/Santhanamsk02/Panimalar",
        featured: false,
    }
];

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);

    // Scroll based 3D entry
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["0% 100%", "50% 50%"]
    });

    const rotateXEntry = useTransform(scrollYProgress, [0, 1], [45, 0]);
    const opacityEntry = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const scaleEntry = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const zEntry = useTransform(scrollYProgress, [0, 1], [-200, 0]);

    // Mouse hover 3D effect
    const [isHovered, setIsHovered] = React.useState(false);
    const mouseX = useSpring(0, { stiffness: 300, damping: 30 });
    const mouseY = useSpring(0, { stiffness: 300, damping: 30 });

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;
        const xPct = mouseXPos / width - 0.5;
        const yPct = mouseYPos / height - 0.5;
        mouseX.set(xPct * 15); // max 15 deg rotation
        mouseY.set(yPct * -15);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            style={{
                rotateX: rotateXEntry,
                opacity: opacityEntry,
                scale: scaleEntry,
                translateZ: zEntry,
            }}
            className="perspective-[2000px] transform-gpu mb-16 relative"
        >
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateY: mouseX,
                    rotateX: mouseY,
                    transformStyle: "preserve-3d",
                }}
                className={`glass-panel relative p-8 md:p-12 w-full h-full group neon-border ${project.featured ? 'border-cyber-blue/40 shadow-[0_0_30px_rgba(0,240,255,0.1)]' : ''}`}
            >
                {/* 3D Inner Content Container */}
                <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
                    <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
                        <div>
                            <motion.span
                                className={`font-mono text-xs border px-3 py-1 mb-4 inline-block tracking-widest uppercase ${project.featured
                                    ? 'text-cyber-blue border-cyber-blue bg-cyber-blue/10 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                                    : 'text-cyber-purple border-cyber-purple bg-cyber-purple/10'
                                    }`}
                            >
                                [{project.status}]
                            </motion.span>
                            <h3 className="text-3xl md:text-4xl font-mono text-white group-hover:text-cyber-blue transition-colors glitch-text leading-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                                {project.title}
                            </h3>
                        </div>

                        {/* Animated circuit icon */}
                        <motion.div
                            className="w-16 h-16 text-cyber-blue/20 hidden md:block"
                            animate={{ rotateZ: 360 }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
                                <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
                            </svg>
                        </motion.div>
                    </div>

                    <p className="text-gray-300 font-sans text-lg mb-8 leading-relaxed max-w-3xl" style={{ transform: "translateZ(20px)" }}>
                        {project.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8" style={{ transform: "translateZ(30px)" }}>
                        <div>
                            <h4 className="font-mono text-cyber-pink mb-4 opacity-80 uppercase text-sm border-b border-cyber-pink/30 pb-2">Capabilities</h4>
                            <ul className="text-gray-400 font-sans space-y-2">
                                {project.capabilities.map((cap, i) => (
                                    <li key={i} className="flex items-start gap-2 group/cap">
                                        <span className="text-cyber-pink mt-0.5 group-hover/cap:scale-150 transition-transform">▹</span>
                                        <span className="group-hover/cap:text-gray-200 transition-colors">{cap}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-mono text-cyber-blue mb-4 opacity-80 uppercase text-sm border-b border-cyber-blue/30 pb-2">Tech_Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((tech, i) => (
                                    <motion.span
                                        key={i}
                                        whileHover={{ scale: 1.1, translateY: -5, boxShadow: "0 10px 15px -3px rgba(0,240,255,0.3)" }}
                                        className="px-4 py-1.5 bg-[#0d0d18] rounded-full border border-white/10 text-sm text-gray-300 hover:border-cyber-blue hover:text-white transition-colors cursor-default font-mono"
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-white/10 relative" style={{ transform: "translateZ(40px)" }}>
                        {project.live && (
                            <motion.a
                                href={project.live}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,240,255,1)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 bg-cyber-blue text-cyber-black font-bold font-mono hover:bg-white transition-colors uppercase tracking-widest rounded shadow-[0_4px_14px_0_rgba(0,240,255,0.39)]"
                            >
                                VIEW_LIVE ↗
                            </motion.a>
                        )}
                        {project.github && (
                            <motion.a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ scale: 1.05, boxShadow: "inset 0 0 15px rgba(0,240,255,0.5)", backgroundColor: "rgba(0,240,255,0.1)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 border border-cyber-blue text-cyber-blue font-bold font-mono transition-all uppercase tracking-widest rounded"
                            >
                                SOURCE_CODE ↗
                            </motion.a>
                        )}
                    </div>
                </div>

                {/* Animated scan line */}
                <motion.div
                    className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent z-0 pointer-events-none opacity-50"
                    animate={{ top: ["-5%", "105%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                    style={{ boxShadow: "0 0 15px 5px rgba(0, 240, 255, 0.2)", transform: "translateZ(-10px)" }}
                />

                {/* Hover Glow */}
                <div
                    className="absolute inset-0 pointer-events-none z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(800px circle at ${isHovered ? mouseX.get() * 20 + 50 : 50}% ${isHovered ? mouseY.get() * 20 + 50 : 50}%, rgba(0,240,255,0.06), transparent 40%)`,
                        transform: "translateZ(-20px)"
                    }}
                />
            </motion.div>
        </motion.div>
    );
};

export default function Projects() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const headerY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
    const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    return (
        <section ref={sectionRef} className="py-32 px-4 md:px-12 relative bg-cyber-black min-h-screen overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">

                {/* 3D Header */}
                <motion.div
                    style={{ y: headerY, opacity: headerOpacity }}
                    className="flex flex-col items-center mb-20 transform-gpu"
                >
                    <div className="flex items-center gap-4 w-full justify-center">
                        <motion.div className="h-[2px] w-24 md:w-48 bg-gradient-to-l from-cyber-blue/50 to-transparent" />
                        <h2 className="text-4xl md:text-6xl font-mono text-white glitch-text text-center uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                            DEPLOYED_SYSTEMS
                        </h2>
                        <motion.div className="h-[2px] w-24 md:w-48 bg-gradient-to-r from-cyber-blue/50 to-transparent" />
                    </div>
                    <p className="mt-6 text-gray-500 font-mono text-sm tracking-widest text-center flex items-center justify-center gap-3">
                        <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>▓▓▓</motion.span>
                        ACCESSING LOGIC MODULES...
                        <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>▓▓▓</motion.span>
                    </p>
                </motion.div>

                <div className="flex flex-col gap-8 perspective-[2000px]">
                    {projects.map((proj, idx) => (
                        <ProjectCard key={idx} project={proj} index={idx} />
                    ))}
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        </section>
    );
}
