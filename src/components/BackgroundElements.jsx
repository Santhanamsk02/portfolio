import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BackgroundElements = () => {
    const mousePos = useRef({ x: 0, y: 0 });
    const blobs = [
        { color: 'bg-cyber-blue', size: 'w-96 h-96', initial: { x: -100, y: -100 } },
        { color: 'bg-cyber-purple', size: 'w-[500px] h-[500px]', initial: { x: 200, y: 100 } },
        { color: 'bg-cyber-pink', size: 'w-80 h-80', initial: { x: -200, y: 300 } },
    ];

    useEffect(() => {
        const handleMouseMove = (e) => {
            mousePos.current = {
                x: (e.clientX - window.innerWidth / 2) / 20,
                y: (e.clientY - window.innerHeight / 2) / 20,
            };

            document.querySelectorAll('.bg-blob').forEach((blob, i) => {
                const speed = 0.02 + i * 0.01;
                const x = mousePos.current.x * (i + 1) * speed;
                const y = mousePos.current.y * (i + 1) * speed;
                blob.style.transform = `translate(${x}rem, ${y}rem)`;
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#020205]">
            {/* Digital Grid */}
            <div className="absolute inset-0 bg-grid opacity-10" />

            {/* Scanline Overlay */}
            <div className="absolute inset-0 scanline opacity-10" />

            {/* Mouse-Reactive Blobs */}
            {blobs.map((blob, i) => (
                <div
                    key={i}
                    className={`absolute rounded-full blur-[120px] opacity-10 bg-blob transition-transform duration-700 ease-out ${blob.color} ${blob.size}`}
                    style={{
                        left: `calc(50% + ${blob.initial.x}px)`,
                        top: `calc(50% + ${blob.initial.y}px)`,
                    }}
                />
            ))}

            {/* Particle System (Simplified Canvas) */}
            <canvas id="bg-particles" className="absolute inset-0 opacity-30" />

            <script dangerouslySetInnerHTML={{
                __html: `
                const canvas = document.getElementById('bg-particles');
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    let particles = [];
                    
                    const resize = () => {
                        canvas.width = window.innerWidth;
                        canvas.height = window.innerHeight;
                    };
                    window.addEventListener('resize', resize);
                    resize();

                    class Particle {
                        constructor() {
                            this.reset();
                        }
                        reset() {
                            this.x = Math.random() * canvas.width;
                            this.y = Math.random() * canvas.height;
                            this.size = Math.random() * 2;
                            this.speedX = (Math.random() - 0.5) * 0.5;
                            this.speedY = (Math.random() - 0.5) * 0.5;
                            this.opacity = Math.random() * 0.5;
                        }
                        update() {
                            this.x += this.speedX;
                            this.y += this.speedY;
                            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
                        }
                        draw() {
                            ctx.fillStyle = \`rgba(0, 240, 255, \${this.opacity})\`;
                            ctx.beginPath();
                            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }

                    for (let i = 0; i < 50; i++) particles.push(new Particle());

                    const animate = () => {
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                        particles.forEach(p => { p.update(); p.draw(); });
                        requestAnimationFrame(animate);
                    };
                    animate();
                }
            ` }} />
        </div>
    );
};

export default BackgroundElements;
