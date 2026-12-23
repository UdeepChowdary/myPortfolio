import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { awardsData } from '../data/awards';
import ScrambleText from './ScrambleText';
import SectionHeader from './SectionHeader';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const CREDENTIALS = [
    {
        id: 'srm-ap',
        issuer: `B.TECH CSE (AI) · ${PROFILE.cgpa} CGPA`,
        title: 'SRM University AP',
        meta: '2024 – Present',
    },
    {
        id: 'google-ai-pro',
        issuer: 'GOOGLE AI',
        title: 'Google AI Professional Certificate',
        meta: 'ID: JPCE3SCS68EB',
    },
    {
        id: 'anthropic-claude',
        issuer: 'ANTHROPIC',
        title: 'Claude 101 & Claude Code 101',
        meta: 'Agentic & LLM Workflows',
    },
    {
        id: 'google-ai-essentials',
        issuer: 'GOOGLE AI',
        title: 'Google AI Essentials',
        meta: 'ID: TO57ECI7XTAD',
    },
];

const About = () => {
    const gridRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion || !gridRef.current) return;

        const ctx = gsap.context(() => {
            const cells = gridRef.current.querySelectorAll('.bento-cell');
            gsap.fromTo(
                cells,
                { opacity: 0.45, y: 16 },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.08,
                    duration: 0.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 86%',
                        once: true,
                    },
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    return (
        <section id="about" className="about-section">
            <div className="container">
                <div ref={gridRef} className="about-bento-shell">
                    <div className="about-dossier-header">
                        <SectionHeader number="04" title="ABOUT" className="about-section-header" />
                        <p className="about-lead">
                            I build intelligent systems where machine learning meets practical software engineering — deterministic, benchmarked, and shipped to production.
                        </p>
                    </div>

                    <div className="about-bottom-2col">
                        <article className="bento-cell">
                            <div className="bento-cell-head">
                                <span className="about-achievements-label">
                                    <ScrambleText text="CREDENTIALS & CERTIFICATIONS" />
                                </span>
                                <span className="bento-crosshair" aria-hidden="true">+</span>
                            </div>
                            <ul className="about-achievements-list">
                                {CREDENTIALS.map((cred) => (
                                    <li key={cred.id} className="about-achievement">
                                        <span className="about-achievement-rank">{cred.issuer}</span>
                                        <span className="about-achievement-name">
                                            {cred.title} <span className="about-achievement-project">· {cred.meta}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        <article className="bento-cell">
                            <div className="bento-cell-head">
                                <span className="about-achievements-label">
                                    <ScrambleText text="VERIFIED HONORS" />
                                </span>
                                <span className="bento-crosshair" aria-hidden="true">+</span>
                            </div>
                            <ul className="about-achievements-list">
                                {awardsData.map((award) => (
                                    <li key={award.id} className="about-achievement">
                                        <span className="about-achievement-rank">{award.rank} · {award.year}</span>
                                        <span className="about-achievement-name">
                                            {award.competition} <span className="about-achievement-project">— {award.project}</span>
                                        </span>
                                    </li>
                                ))}
                                <li className="about-achievement">
                                    <span className="about-achievement-rank">4th Runner-Up · 2025</span>
                                    <span className="about-achievement-name">
                                        Hack MSC 2.0 <span className="about-achievement-project">— IoT Mining Safety</span>
                                    </span>
                                </li>
                            </ul>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
