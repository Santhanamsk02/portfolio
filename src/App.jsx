import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import SoftSkills from './components/SoftSkills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import BackgroundElements from './components/BackgroundElements';

function App() {
    const [loading, setLoading] = useState(true);

    return (
        <AnimatePresence mode="wait">
            {loading ? (
                <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
            ) : (
                <SmoothScroll key="main-content">
                    <CustomCursor />
                    <BackgroundElements />
                    <Navbar />

                    <motion.main
                        initial={{ opacity: 0, clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
                        animate={{ opacity: 1, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
                        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                        className="min-h-screen relative"
                    >
                        <section id="home"><Hero /></section>
                        <section id="about"><About /></section>
                        <section id="skills"><Skills /></section>
                        <SoftSkills />
                        <section id="projects"><Projects /></section>
                        <section id="experience"><Experience /></section>
                        <section id="education"><Education /></section>
                        <section id="contact"><Contact /></section>
                        <Footer />
                    </motion.main>
                </SmoothScroll>
            )}
        </AnimatePresence>
    );
}

export default App;
