import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import HireMeModal from './HireMeModal';
import './Navbar.css';

// Defined outside the component so the reference is stable
const NAV_LINKS = [
    { name: 'WORK',    href: '#projects' },
    { name: 'ABOUT',   href: '#about'    },
    { name: 'STACK',   href: '#skills'   },
    { name: 'JOURNEY', href: '#journey'  },
    { name: 'CONTACT', href: '#contact'  },
];

const Navbar = () => {
    const [isScrolled,    setIsScrolled]    = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mobileOpen,    setMobileOpen]    = useState(false);
    const [hireMeOpen,    setHireMeOpen]    = useState(false);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 260,
        damping: 32,
        restDelta: 0.001,
    });

    // Scroll: add border shadow once user moves off top and pin active hero at top
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            if (window.scrollY < 80) {
                setActiveSection('hero');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Active section via IntersectionObserver. Lazy sections mount late, so we
    // retry briefly — but bounded, so unknown routes don't poll forever.
    useEffect(() => {
        const handleIntersect = (entries) => {
            if (window.scrollY < 80) {
                setActiveSection('hero');
                return;
            }
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        };

        const observer = new IntersectionObserver(handleIntersect, {
            root: null,
            rootMargin: '-20% 0px -40% 0px',
            threshold: 0,
        });

        const ids = ['hero', ...NAV_LINKS.map((link) => link.href.substring(1))];
        const observedElements = new Set();

        const checkElements = () => {
            ids.forEach((id) => {
                if (observedElements.has(id)) return;
                const el = document.getElementById(id);
                if (el) {
                    observer.observe(el);
                    observedElements.add(id);
                }
            });
            if (observedElements.size === ids.length) {
                clearInterval(interval);
            }
        };

        let attempts = 0;
        const interval = setInterval(() => {
            attempts += 1;
            checkElements();
            if (attempts >= 20) clearInterval(interval);
        }, 250);
        checkElements();

        return () => {
            clearInterval(interval);
            observer.disconnect();
        };
    }, []);

    // Close mobile menu on anchor click
    const handleNavClick = useCallback(() => setMobileOpen(false), []);

    // Escape to close, plus scroll lock and resize handling while open
    useEffect(() => {
        if (!mobileOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setMobileOpen(false);
        };
        const desktopQuery = window.matchMedia('(min-width: 768px)');
        const handleBreakpoint = (event) => {
            if (event.matches) setMobileOpen(false);
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);
        desktopQuery.addEventListener('change', handleBreakpoint);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            desktopQuery.removeEventListener('change', handleBreakpoint);
        };
    }, [mobileOpen]);

    return (
        <>
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="nav-content">
                    <a href="#hero" className="logo" aria-label="Udeep Chowdary home">
                        UDEEP<span className="logo-dot">.</span>
                    </a>

                    {/* Desktop links */}
                    <div className="nav-links-center" role="navigation" aria-label="Main navigation">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`nav-link ${isActive ? 'active' : ''}`}
                                >
                                    <span className="nav-link-text">{link.name}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-indicator"
                                            className="nav-indicator"
                                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    <div className="nav-actions">
                        <button type="button" className="hire-me-btn" onClick={() => setHireMeOpen(true)} aria-label="Hire Me">
                            [ HIRE ME ]
                        </button>
                        <ThemeToggle />
                        {/* Hamburger — mobile only */}
                        <button
                            type="button"
                            className="nav-hamburger"
                            onClick={() => setMobileOpen((open) => !open)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
                <div className="nav-border-bottom" />
                <motion.div className="nav-scroll-progress" style={{ scaleX }} aria-hidden="true" />
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="mobile-menu-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setMobileOpen(false)}
                        aria-hidden="true"
                    />
                )}
                {mobileOpen && (
                    <motion.div
                        id="mobile-menu"
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        role="navigation"
                        aria-label="Mobile navigation"
                    >
                        {NAV_LINKS.map((link, i) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                                onClick={handleNavClick}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05, duration: 0.2 }}
                            >
                                <span className="mobile-link-num">0{i + 1}</span>
                                {link.name}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hire Me Modal */}
            <HireMeModal isOpen={hireMeOpen} onClose={() => setHireMeOpen(false)} />
        </>
    );
};

export default Navbar;
