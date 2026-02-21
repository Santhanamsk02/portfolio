import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
    {
        label: "GitHub", href: "https://github.com/Santhanamsk02", icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
        )
    },
    {
        label: "LinkedIn", href: "https://www.linkedin.com/in/sandhana-krishnan-h/", icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
        )
    },
    {
        label: "LeetCode", href: "https://leetcode.com/u/xpqYYQp8t3/", icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" /></svg>
        )
    },
    {
        label: "Email", href: "mailto:santhanakrishnan9360@gmail.com", icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
        )
    },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#050510] border-t border-cyber-gray/20 pt-16 pb-8 px-4 md:px-12 overflow-hidden">
            {/* Glowing top border */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-[1px]"
                style={{ background: "linear-gradient(90deg, transparent, #00f0ff, #9d4edd, #ff003c, transparent)" }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Brand */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-4"
                        >
                            <span className="text-2xl font-mono font-bold text-cyber-blue">SK.</span>
                            <span className="text-lg font-mono text-cyber-pink">dev</span>
                        </motion.div>
                        <p className="text-gray-500 font-sans text-sm leading-relaxed">
                            Full Stack Developer & AI Engineer crafting intelligent digital experiences with cutting-edge technologies.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-mono text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
                        <div className="grid grid-cols-2 gap-2">
                            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((link) => (
                                <motion.a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    whileHover={{ x: 4, color: "#00f0ff" }}
                                    className="font-mono text-sm text-gray-500 hover:text-cyber-blue transition-colors py-1"
                                >
                                    /{link.toLowerCase()}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-mono text-white text-sm uppercase tracking-wider mb-4">Connect</h4>
                        <div className="flex gap-3">
                            {socialLinks.map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={{ scale: 1.15, y: -4 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/50 transition-all"
                                    title={social.label}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>

                        {/* Status indicator */}
                        <div className="mt-6 flex items-center gap-2">
                            <motion.div
                                className="w-2.5 h-2.5 rounded-full bg-green-500"
                                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <span className="font-mono text-xs text-gray-500">System Online — Ready to Collaborate</span>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-gradient-to-r from-transparent via-cyber-gray/30 to-transparent mb-6" />

                {/* Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <motion.p
                        className="font-mono text-xs text-gray-600"
                        whileHover={{ color: "#00f0ff" }}
                    >
                        © 2026 Sandhana Krishnan H. All operations logged.
                    </motion.p>
                    <motion.p
                        className="font-mono text-xs text-cyber-blue/50"
                        animate={{ textShadow: ["0 0 5px rgba(0,240,255,0.3)", "0 0 15px rgba(0,240,255,0.6)", "0 0 5px rgba(0,240,255,0.3)"] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        SYSTEM READY FOR COLLABORATION.
                    </motion.p>
                </div>
            </div>
        </footer>
    );
}
