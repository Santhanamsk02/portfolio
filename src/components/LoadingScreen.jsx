import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
    const [status, setStatus] = useState(0);
    const [glitch, setGlitch] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setStatus(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 800);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 15) + 5;
            });
        }, 150);

        const glitchInterval = setInterval(() => {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 100);
        }, 3000);

        return () => {
            clearInterval(timer);
            clearInterval(glitchInterval);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{
                clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
            className="fixed inset-0 z-[999] bg-[#020205] flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-grid opacity-10" />

            {/* Logo Container */}
            <div className="relative mb-12">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className={`text-6xl md:text-8xl font-mono font-bold tracking-tighter text-white relative ${glitch ? 'glitch-text' : ''}`}
                    data-text="SK.dev"
                >
                    <span className="text-cyber-blue">SK</span>
                    <span className="text-cyber-pink">.dev</span>
                </motion.div>

                {/* Holographic Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-8 border border-cyber-blue/20 rounded-full border-dashed"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-12 border border-cyber-purple/10 rounded-full border-dotted"
                />
            </div>

            {/* Progress Bar Container */}
            <div className="w-64 h-1 bg-white/5 relative overflow-hidden rounded-full mb-4">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                    initial={{ x: "-100%" }}
                    animate={{ x: `${status - 100}%` }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                />
            </div>

            {/* Status Text */}
            <div className="font-mono text-xs tracking-[0.2em] flex flex-col items-center gap-2">
                <div className="text-cyber-blue flex items-center gap-3">
                    <span className="animate-pulse">●</span>
                    INITIALIZING_SYSTEM_CORE
                    <span className="text-white/40">{Math.min(status, 100)}%</span>
                </div>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={status}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-gray-500 uppercase text-[8px]"
                    >
                        {status < 30 && "Securing neural pathways..."}
                        {status >= 30 && status < 60 && "Injecting visual protocols..."}
                        {status >= 60 && status < 90 && "Synchronizing holographic buffers..."}
                        {status >= 90 && "Identity verified. Welcome, User."}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Scanline Effect */}
            <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
        </motion.div>
    );
};

export default LoadingScreen;
