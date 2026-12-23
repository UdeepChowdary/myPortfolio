import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import ResumeModal from './ResumeModal';
import ScrambleText from './ScrambleText';
import './Hero.css';

const DESKTOP_PORTRAIT_MEDIA = '(min-width: 1024px)';

const Hero = ({ onTerminalClick }) => {
    const { theme } = useTheme();
    const prefersReducedMotion = useReducedMotion();
    const stageRef = useRef(null);
    const [showVisual, setShowVisual] = useState(() => window.matchMedia(DESKTOP_PORTRAIT_MEDIA).matches);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    useEffect(() => {
        const query = window.matchMedia(DESKTOP_PORTRAIT_MEDIA);
        const handleChange = (event) => setShowVisual(event.matches);
        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                if (onTerminalClick) onTerminalClick();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onTerminalClick]);

    const handleStageMove = (event) => {
        if (prefersReducedMotion || !stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        stageRef.current.style.setProperty('--hx', `${(nx * 14).toFixed(1)}px`);
        stageRef.current.style.setProperty('--hy', `${(ny * 10).toFixed(1)}px`);
        stageRef.current.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`);
        stageRef.current.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
    };

    const handleStageLeave = () => {
        if (!stageRef.current) return;
        stageRef.current.style.setProperty('--hx', '0px');
        stageRef.current.style.setProperty('--hy', '0px');
        stageRef.current.style.setProperty('--ry', '0deg');
        stageRef.current.style.setProperty('--rx', '0deg');
    };

    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="hero-grid">
                    {/* ── LEFT: Unboxed Editorial Composition ── */}
                    <div className="hero-content">
                        <motion.div
                            className="hero-eyebrow"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="hero-availability-dot" aria-hidden="true" />
                            <span className="hero-availability-status">
                                <ScrambleText text="OPEN TO WORK" />
                            </span>
                        </motion.div>

                        <h1 className="hero-title">
                            <span className="hero-title-mask">
                                <motion.span
                                    className="hero-title-line"
                                    initial={{ y: '105%' }}
                                    animate={{ y: '0%' }}
                                    transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <span>UDEEP</span>
                                </motion.span>
                            </span>
                            <span className="hero-title-mask">
                                <motion.span
                                    className="hero-title-line"
                                    initial={{ y: '105%' }}
                                    animate={{ y: '0%' }}
                                    transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <span>CHOWDARY</span>
                                </motion.span>
                            </span>
                            <span className="hero-title-mask">
                                <motion.span
                                    className="hero-title-line"
                                    initial={{ y: '105%' }}
                                    animate={{ y: '0%' }}
                                    transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <span>NARIPEDDI</span>
                                    <span className="hero-title-dot" aria-hidden="true">.</span>
                                </motion.span>
                            </span>
                        </h1>

                        <motion.p
                            className="hero-subtitle"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Architecting production LLM agents, computer vision pipelines, and resilient applied AI systems.
                        </motion.p>

                        <motion.div
                            className="hero-actions"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <a href="#projects" className="btn btn-primary hero-cta-primary">
                                <span>View Work</span>
                                <ArrowRight size={16} className="hero-cta-arrow" aria-hidden="true" />
                            </a>
                            <button
                                type="button"
                                className="btn btn-outline hero-cta-secondary"
                                onClick={() => setIsResumeOpen(true)}
                            >
                                Resume
                            </button>
                            {onTerminalClick && (
                                <button
                                    type="button"
                                    className="cmd-k-trigger"
                                    onClick={onTerminalClick}
                                    title="Open Command Palette (Cmd/Ctrl + K)"
                                    aria-label="Open Command Palette"
                                >
                                    <Terminal size={14} aria-hidden="true" />
                                    <span>CMD + K</span>
                                </button>
                            )}
                        </motion.div>

                        <motion.dl
                            className="hero-facts"
                            aria-label="Key highlights"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="hero-fact-col">
                                <dt>ACADEMICS</dt>
                                <dd>{PROFILE.cgpa} CGPA · SRM AP</dd>
                            </div>
                            <div className="hero-fact-col">
                                <dt>RECOGNITION</dt>
                                <dd>IEEE 1st Place Winner</dd>
                            </div>
                            <div className="hero-fact-col">
                                <dt>FLAGSHIP WORK</dt>
                                <dd>MedLens · DevPilot AI · CampusHub</dd>
                            </div>
                        </motion.dl>
                    </div>

                    {/* ── RIGHT: Pure Lifted Portrait on Open Canvas ── */}
                    {showVisual && (
                        <motion.div
                            ref={stageRef}
                            className="hero-visual"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                            onMouseMove={handleStageMove}
                            onMouseLeave={handleStageLeave}
                        >
                            <div className="hero-portrait-glow" aria-hidden="true" />
                            <div className="hero-figure-rig">
                                <img
                                    src={theme === 'light' ? '/projects/hero-3d-light.jpg' : '/projects/hero-3d-dark.jpg'}
                                    alt="Portrait of Udeep Chowdary"
                                    className={`hero-profile-image ${theme === 'light' ? 'is-light' : 'is-dark'}`}
                                    width={832}
                                    height={1248}
                                    fetchPriority="high"
                                    decoding="async"
                                />
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>

            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
            />
        </section>
    );
};

export default Hero;
