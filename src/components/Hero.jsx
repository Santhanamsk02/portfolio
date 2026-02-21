import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';

const roles = [
    "Full Stack Developer",
    "AI Engineer",
    "Creative Coder",
    "Python Programmer",
];

/* ── Typing Effect ── */
function TypingEffect() {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[currentRoleIndex];
        let timeout;
        if (!isDeleting) {
            if (displayText.length < currentRole.length) {
                timeout = setTimeout(() => setDisplayText(currentRole.slice(0, displayText.length + 1)), 80);
            } else {
                timeout = setTimeout(() => setIsDeleting(true), 2000);
            }
        } else {
            if (displayText.length > 0) {
                timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40);
            } else {
                setIsDeleting(false);
                setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
            }
        }
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, currentRoleIndex]);

    return (
        <span className="text-cyber-blue font-mono drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]">
            {displayText}
            <span className="animate-pulse text-cyber-pink">|</span>
        </span>
    );
}

/* ── Particle System ── */
function Particles({ scrollY }) {
    const yTransform = useTransform(scrollY, [0, 1000], [0, 400]);

    const particles = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        dur: Math.random() * 10 + 8,
        delay: Math.random() * 5,
    }));

    return (
        <motion.div style={{ y: yTransform }} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.id % 3 === 0 ? '#00f0ff' : p.id % 3 === 1 ? '#9d4edd' : '#ff003c',
                    }}
                    animate={{
                        y: [0, -60, 0],
                        x: [0, Math.random() * 30 - 15, 0],
                        opacity: [0, 0.8, 0],
                        scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                        duration: p.dur,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: p.delay,
                    }}
                />
            ))}
        </motion.div>
    );
}

/* ── Floating Code Snippets ── */
function FloatingCode({ scrollY }) {
    const yTransform = useTransform(scrollY, [0, 1000], [0, 600]);

    const snippets = [
        'const ai = new NeuralNet();',
        'await deploy(buildProd());',
        'render(<CyberApp />);',
        'model.train(dataset);',
        'api.authenticate(token);',
        'db.query("SELECT * FROM");',
        'socket.emit("data");',
        'npm run build',
    ];

    return (
        <motion.div style={{ y: yTransform }} className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.07]">
            {snippets.map((snippet, i) => (
                <motion.div
                    key={i}
                    className="absolute font-mono text-xs text-cyber-blue whitespace-nowrap"
                    style={{
                        left: `${5 + (i * 12) % 90}%`,
                        top: `${10 + (i * 11) % 80}%`,
                    }}
                    animate={{
                        y: [0, -40, 0],
                        x: [0, 15, 0],
                        opacity: [0.2, 0.8, 0.2],
                        rotateZ: [0, i % 2 === 0 ? 2 : -2, 0],
                    }}
                    transition={{
                        duration: 7 + i * 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.8,
                    }}
                >
                    {snippet}
                </motion.div>
            ))}
        </motion.div>
    );
}

/* ── Glitch Name Component ── */
function GlitchName({ name }) {
    const textRef = useRef(null);

    useEffect(() => {
        const el = textRef.current;
        if (!el) return;

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 4 });
        tl.to(el, { duration: 0.1, skewX: 10, ease: 'power4.inOut' })
            .to(el, { duration: 0.04, skewX: 0, ease: 'power4.inOut' })
            .to(el, { duration: 0.04, opacity: 0.8, ease: 'power4.inOut' })
            .to(el, { duration: 0.04, opacity: 1, ease: 'power4.inOut' })
            .to(el, { duration: 0.08, x: -3, ease: 'power4.inOut' })
            .to(el, { duration: 0.08, x: 0, ease: 'power4.inOut' });

        return () => tl.kill();
    }, []);

    return (
        <div ref={textRef} className="relative inline-block hover:scale-105 transition-transform duration-300">
            <span className="relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{name}</span>
            <span className="absolute top-0 left-0 z-0 opacity-70" style={{ color: '#00f0ff', clipPath: 'polygon(0 0, 100% 0, 100% 33%, 0 33%)', transform: 'translate(-2px, -1px)' }}>{name}</span>
            <span className="absolute top-0 left-0 z-0 opacity-70" style={{ color: '#ff003c', clipPath: 'polygon(0 67%, 100% 67%, 100% 100%, 0 100%)', transform: 'translate(2px, 1px)' }}>{name}</span>
        </div>
    );
}

/* ── Orbiting Rings ── */
function OrbitRings({ scrollY }) {
    const yTransform = useTransform(scrollY, [0, 1000], [0, 200]);
    const rotateTransform = useTransform(scrollY, [0, 1000], [0, 180]);

    return (
        <motion.div
            style={{ y: yTransform, rotateZ: rotateTransform }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] pointer-events-none z-0 opacity-20"
        >
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border shadow-[0_0_30px_inset_rgba(255,255,255,0.1)]"
                    style={{ borderColor: i === 0 ? '#00f0ff' : i === 1 ? '#9d4edd' : '#ff003c', inset: `${i * 60}px` }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
                />
            ))}
        </motion.div>
    );
}

/* ── HERO SECTION ── */
export default function Hero() {
    // Scroll Parallax
    const { scrollY } = useScroll();
    const yContent = useTransform(scrollY, [0, 1000], [0, 300]);
    const opacityContent = useTransform(scrollY, [0, 500], [1, 0]);
    const scaleContent = useTransform(scrollY, [0, 500], [1, 0.8]);

    // 3D Mouse Tilt
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const mouseX = useSpring(0, { stiffness: 100, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 100, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30; // Max rotation 15deg
            const y = (e.clientY / window.innerHeight - 0.5) * -30;
            mouseX.set(x);
            mouseY.set(y);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    const staggerContainer = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 40, translateZ: -50 },
        visible: { opacity: 1, y: 0, translateZ: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
    };

    return (
        <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid [perspective:1000px]">
            {/* Layers */}
            <div className="absolute inset-0 bg-cyber-black/85 -z-10" />

            <Particles scrollY={scrollY} />
            <FloatingCode scrollY={scrollY} />
            <OrbitRings scrollY={scrollY} />

            {/* Animated gradient blobs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full blur-[150px] -z-10"
                style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.12), transparent 70%)' }}
                animate={{ scale: [1, 1.3, 1], x: [0, 50, 0], y: [0, -30, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full blur-[120px] -z-10"
                style={{ background: 'radial-gradient(circle, rgba(157,78,221,0.1), transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1], x: [0, -40, 0], y: [0, 30, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* 3D Content Container */}
            <motion.div
                style={{ y: yContent, opacity: opacityContent, scale: scaleContent }}
                className="w-full h-full flex items-center justify-center"
            >
                <motion.div
                    style={{ rotateY: mouseX, rotateX: mouseY }}
                    className="z-10 flex flex-col items-center justify-center text-center px-4 max-w-6xl transform-gpu [transform-style:preserve-3d]"
                >
                    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col items-center justify-center">

                        {/* System greeting */}
                        <motion.div variants={fadeUp} className="font-mono text-xs text-cyber-purple uppercase tracking-[0.3em] mb-4 flex items-center gap-2 transform-gpu" style={{ translateZ: 20 }}>
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            SYSTEM ONLINE — IDENTITY VERIFIED
                        </motion.div>

                        {/* ═══ THE NAME ═══ */}
                        <motion.div className="flex flex-col items-center justify-center transform-gpu" style={{ translateZ: 50 }}>
                            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold mb-2 font-mono uppercase tracking-tighter leading-none">
                                <GlitchName name="SANDHANA" />
                            </motion.h1>
                            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold mb-6 font-mono uppercase tracking-tighter leading-none">
                                <span className="text-cyber-blue drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]">KRISHNAN </span>
                                <span className="text-cyber-pink drop-shadow-[0_0_15px_rgba(255,0,60,0.4)]">H</span>
                            </motion.h1>
                        </motion.div>

                        {/* Typing effect */}
                        <motion.div variants={fadeUp} className="text-xl md:text-3xl mb-4 h-10 font-bold transform-gpu" style={{ translateZ: 30 }}>
                            <TypingEffect />
                        </motion.div>

                        {/* Tagline */}
                        <motion.p variants={fadeUp} className="text-sm md:text-lg text-gray-400 max-w-2xl mb-12 leading-relaxed transform-gpu" style={{ translateZ: 10 }}>
                            Building AI-powered applications with immersive frontend experiences and scalable backend architectures. Deep dive into the cybernetic realm of my portfolio.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 transform-gpu" style={{ translateZ: 40 }}>
                            {[
                                { label: "Initiate Projects", href: "#projects", color: "cyber-blue" },
                                { label: "Download Resume", href: "/Sandhana_Krishnan_H_Resume.docx", color: "cyber-purple", download: true },
                                { label: "Contact Node", href: "#contact", color: "cyber-pink" },
                            ].map((btn, i) => (
                                <motion.a
                                    key={i}
                                    href={btn.href}
                                    download={btn.download || undefined}
                                    whileHover={{ scale: 1.05, translateZ: 20 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-8 py-4 bg-[#0d0d18] text-${btn.color} border border-${btn.color}/50 rounded-lg font-mono hover-neon uppercase tracking-widest relative overflow-hidden group text-center shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
                                >
                                    <span className="relative z-10">{btn.label}</span>
                                    <div className={`absolute inset-0 bg-${btn.color}/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out`} />
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Social Links Row */}
                        <motion.div variants={fadeUp} className="mt-16 flex items-center gap-8 transform-gpu" style={{ translateZ: 20 }}>
                            {[
                                { label: "GitHub", href: "https://github.com/Santhanamsk02" },
                                { label: "LinkedIn", href: "https://www.linkedin.com/in/sandhana-krishnan-h/" },
                                { label: "LeetCode", href: "https://leetcode.com/u/xpqYYQp8t3/" },
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={{ scale: 1.2, translateZ: 10, color: '#00f0ff' }}
                                    className="font-mono text-sm text-gray-500 transition-colors uppercase tracking-widest border-b border-transparent hover:border-cyber-blue/50 pb-1"
                                >
                                    {social.label}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">Scroll_Down</span>
                <div className="w-5 h-8 border-2 border-cyber-blue/50 rounded-full flex items-start justify-center p-1">
                    <motion.div
                        className="w-1 h-1.5 bg-cyber-blue rounded-full"
                        animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>

            {/* Scanline overlay */}
            <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_4px] opacity-[0.12] z-50" />
        </section>
    );
}
