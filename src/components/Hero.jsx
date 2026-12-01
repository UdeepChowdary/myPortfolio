import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import ResumeModal from './ResumeModal';
import './Hero.css';

const Hero = ({ onTerminalClick }) => {
    const { theme } = useTheme();
    const [showVisual, setShowVisual] = useState(() => window.matchMedia('(min-width: 1100px)').matches);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    // The portrait is hidden below 1100px; unmounting it keeps its 400 kB off
    // mobile networks entirely.
    useEffect(() => {
        const query = window.matchMedia('(min-width: 1100px)');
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

    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="grid-12 hero-grid">

                    {/* ── LEFT: Identity text ── */}
                    <div className="hero-content">
                        <motion.div
                            className="hero-role-row"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="hero-role-label">AI / ML ENGINEER</span>
                            <span className="hero-role-sep" aria-hidden="true">/</span>
                            <span className="hero-availability-badge">
                                <span className="hero-availability-dot" aria-hidden="true" />
                                OPEN FOR ROLES
                            </span>
                        </motion.div>

                        <h1 className="hero-title">
                            {['UDEEP', 'CHOWDARY', 'NARIPEDDI'].map((word, index) => (
                                <span key={word} className="hero-title-mask">
                                    <motion.span
                                        className="hero-title-line"
                                        initial={{ y: '105%' }}
                                        animate={{ y: '0%' }}
                                        transition={{
                                            duration: 0.75,
                                            delay: 0.08 + index * 0.09,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </h1>

                        <motion.p
                            className="hero-subtitle"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Applied AI engineer shipping models as products — computer vision, autonomous agents, and the interfaces around them.
                        </motion.p>

                        <motion.div
                            className="hero-actions"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <a href="#projects" className="btn btn-primary">
                                VIEW WORK <ArrowRight size={16} />
                            </a>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => setIsResumeOpen(true)}
                            >
                                RESUME
                            </button>
                            {onTerminalClick && (
                                <button
                                    type="button"
                                    className="cmd-k-trigger"
                                    onClick={onTerminalClick}
                                    title="Open Command Palette (Cmd/Ctrl + K)"
                                    aria-label="Open Command Palette"
                                >
                                    <Terminal size={14} />
                                    <span>CMD + K</span>
                                </button>
                            )}
                        </motion.div>
                    </div>

                    {/* ── RIGHT: Editorial identity composition ── */}
                    {showVisual && (
                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="hero-image-wrapper">
                            <span className="hero-corner tl" aria-hidden="true" />
                            <span className="hero-corner tr" aria-hidden="true" />
                            <span className="hero-corner bl" aria-hidden="true" />
                            <span className="hero-corner br" aria-hidden="true" />
                            {/* Only the active theme variant is mounted, so the hidden portrait is never downloaded */}
                            <img
                                src={theme === 'light' ? '/projects/hero-light.webp' : '/projects/hero-dark.webp'}
                                alt="Portrait of Udeep Chowdary"
                                className="hero-profile-image"
                                width="900"
                                height="1350"
                                fetchPriority="high"
                                decoding="async"
                            />
                            <div className="hero-plate-caption">
                                <span>FIG. 01 // APPLIED AI</span>
                                <span>SRM AP · {PROFILE.cgpa} CGPA</span>
                            </div>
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
