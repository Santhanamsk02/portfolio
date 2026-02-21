import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const contactCards = [
    {
        label: "EMAIL",
        value: "santhanakrishnan9360@gmail.com",
        href: "mailto:santhanakrishnan9360@gmail.com",
        color: "#00f0ff",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
    {
        label: "PHONE",
        value: "+91 9344088926",
        href: "tel:+919344088926",
        color: "#9d4edd",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
    },
    {
        label: "LOCATION",
        value: "Chennai, Tamil Nadu",
        href: null,
        color: "#ff003c",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
            </svg>
        ),
    },
];

const CardItem = ({ card, index }) => {
    const Tag = card.href ? "a" : "div";
    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Tag
                href={card.href || undefined}
                className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-cyber-gray/30 hover:border-cyber-blue/30 transition-all group cursor-pointer"
                style={{ "--card-color": card.color }}
            >
                <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border"
                    style={{ borderColor: `${card.color}30`, backgroundColor: `${card.color}10`, color: card.color }}
                >
                    {card.icon}
                </div>
                <div className="flex-grow min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-gray-500">{card.label}</div>
                    <div className="font-mono text-sm text-white truncate">{card.value}</div>
                </div>
            </Tag>
        </motion.div>
    );
};

export default function Contact() {
    const [status, setStatus] = useState('idle'); // idle, sending, sent
    const formRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate network delay
        setTimeout(() => {
            setStatus('sent');
            setTimeout(() => setStatus('idle'), 5000);
        }, 2000);
    };

    return (
        <section className="py-24 px-4 md:px-12 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left side: Info & Cards */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-6 leading-tight">
                                <span className="text-cyber-blue">/</span>CONTACT_<span className="text-cyber-pink">NODE</span>
                            </h2>
                            <p className="text-gray-400 font-sans text-lg max-w-md">
                                Secure connection established. Send an encrypted message or reach out via traditional protocols.
                            </p>
                        </motion.div>

                        <div className="space-y-4 mb-10">
                            {contactCards.map((card, idx) => (
                                <CardItem key={idx} card={card} index={idx} />
                            ))}
                        </div>

                        {/* Availability Banner */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="p-5 rounded-xl border border-green-500/20 bg-green-500/5 backdrop-blur-sm"
                        >
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping" />
                                </div>
                                <div>
                                    <div className="font-mono text-green-400 font-bold text-sm tracking-tighter">OPERATIONAL_STATUS: ACTIVE</div>
                                    <div className="font-sans text-gray-500 text-xs">Ready for Internships & Collaborations</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right side: Animated Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-8 relative border-cyber-blue/20"
                    >
                        {/* Decorative corners */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-blue" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-blue" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-pink" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-pink" />

                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="font-mono text-[10px] text-cyber-blue tracking-widest uppercase ml-1">Identity_Input</label>
                                <div className="relative group">
                                    <input
                                        required
                                        type="text"
                                        placeholder="NAME"
                                        className="w-full bg-[#0d0d18]/80 border border-white/10 rounded-lg py-3 px-4 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue/40 transition-all"
                                    />
                                    <div className="absolute inset-0 bg-cyber-blue/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity rounded-lg" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="font-mono text-[10px] text-cyber-purple tracking-widest uppercase ml-1">Comms_Frequency</label>
                                <div className="relative group">
                                    <input
                                        required
                                        type="email"
                                        placeholder="EMAIL_ADDRESS"
                                        className="w-full bg-[#0d0d18]/80 border border-white/10 rounded-lg py-3 px-4 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple/40 transition-all"
                                    />
                                    <div className="absolute inset-0 bg-cyber-purple/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity rounded-lg" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="font-mono text-[10px] text-cyber-pink tracking-widest uppercase ml-1">Packet_Payload</label>
                                <div className="relative group">
                                    <textarea
                                        required
                                        rows="4"
                                        placeholder="ENCRYPTED_MESSAGE..."
                                        className="w-full bg-[#0d0d18]/80 border border-white/10 rounded-lg py-3 px-4 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-cyber-pink focus:ring-1 focus:ring-cyber-pink/40 transition-all resize-none"
                                    ></textarea>
                                    <div className="absolute inset-0 bg-cyber-pink/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity rounded-lg" />
                                </div>
                            </div>

                            <div className="relative pt-4">
                                <motion.button
                                    type="submit"
                                    disabled={status !== 'idle'}
                                    className={`w-full py-4 font-mono font-bold tracking-widest rounded-lg border-2 transition-all relative overflow-hidden group 
                                        ${status === 'sent' ? 'bg-green-500 border-green-500 text-white' : 'bg-transparent border-cyber-blue text-cyber-blue hover:bg-cyber-blue/10'}`}
                                >
                                    <AnimatePresence mode="wait">
                                        {status === 'idle' && (
                                            <motion.span
                                                key="idle"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                className="flex items-center justify-center gap-3"
                                            >
                                                TRANSMIT_DATA <span className="group-hover:translate-x-1 transition-transform">→</span>
                                            </motion.span>
                                        )}
                                        {status === 'sending' && (
                                            <motion.div
                                                key="sending"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="flex items-center justify-center gap-3"
                                            >
                                                <motion.span
                                                    animate={{
                                                        y: [0, -100],
                                                        x: [0, 5, -5, 0],
                                                        opacity: [1, 0]
                                                    }}
                                                    transition={{ duration: 1, ease: "easeIn" }}
                                                    className="text-xl"
                                                >
                                                    🚀
                                                </motion.span>
                                                UPLOADING...
                                            </motion.div>
                                        )}
                                        {status === 'sent' && (
                                            <motion.span
                                                key="sent"
                                                initial={{ opacity: 0, scale: 0.5 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="flex items-center justify-center gap-3 font-bold"
                                            >
                                                DATA_TRANSMITTED_SUCCESSFULLY!
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
