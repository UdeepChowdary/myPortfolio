import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './Approach.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
    {
        num: '01',
        verb: '>>>',
        title: 'UNDERSTAND',
        body: 'Map the problem space before writing a single line. I study constraints, edge cases, and real user needs until the solution path is clear and the trade-offs are named.',
    },
    {
        num: '02',
        verb: '///',
        title: 'ENGINEER',
        body: 'Build for correctness first — clean abstractions, modular systems, tested interfaces. Optimize for speed and scale only where signals from production demand it.',
    },
    {
        num: '03',
        verb: '\\\\',
        title: 'SHIP',
        body: 'Deploy early. Gather real signals from real users. Iterate fast. A shipped product with one flaw teaches more than a perfect design that never exists.',
    },
];

const TICKER_ITEMS = [
    'PRESIDENT · KALCOUNCIL (SRM AP)',
    'MEDLENS · DEVPILOT AI · CAMPUSHUB',
    'SRM UNIVERSITY AP · 9.07 CGPA',
    'IEEE GENESIS 2026 1ST PLACE',
    'APPLIED AI & VISION SYSTEMS',
    'PRODUCTION FULL-STACK DELIVERY',
];

const Approach = () => {
    const stepsRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [marqueePaused, setMarqueePaused] = useState(false);

    useEffect(() => {
        if (prefersReducedMotion || !stepsRef.current) return;

        const ctx = gsap.context(() => {
            const words = stepsRef.current.querySelectorAll('.scrub-word');
            if (!words.length) return;

            gsap.fromTo(
                words,
                { opacity: 0.25 },
                {
                    opacity: 1,
                    stagger: 0.03,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: stepsRef.current,
                        start: 'top 80%',
                        end: 'bottom 55%',
                        scrub: 0.8,
                    },
                }
            );
        }, stepsRef);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    return (
        <section id="approach" className="approach-section">
            <div className="container">
                <SectionHeader number="03" title="APPROACH" />

                <div ref={stepsRef} className="approach-steps">
                    {STEPS.map((step) => (
                        <article key={step.num} className="approach-step">
                            <div className="step-num-row">
                                <samp className="step-num">[ UNIT // {step.num} ]</samp>
                                <span className="step-verb">{step.verb}</span>
                            </div>
                            <div className="step-rule" />
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-body">
                                {step.body.split(' ').map((word, wIdx) => (
                                    <span key={wIdx} className="scrub-word">
                                        {word}{' '}
                                    </span>
                                ))}
                            </p>
                        </article>
                    ))}
                </div>

                {/* Infinite Industrial Telemetry Marquee with accessible Pause control */}
                <div className={`currently-strip ${marqueePaused ? 'is-paused' : ''}`}>
                    <button
                        type="button"
                        className="currently-label"
                        onClick={() => setMarqueePaused((prev) => !prev)}
                        aria-label={marqueePaused ? 'Resume live ticker' : 'Pause live ticker'}
                    >
                        <span className={`currently-pulse ${marqueePaused ? 'is-paused' : ''}`} aria-hidden="true" />
                        <span>{marqueePaused ? 'PAUSED' : 'LIVE'}</span>
                    </button>

                    <div className="marquee-viewport">
                        <div className="marquee-track">
                            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                                <span key={idx} className="marquee-item" aria-hidden={idx >= TICKER_ITEMS.length ? 'true' : undefined}>
                                    {item} <span className="currently-sep" aria-hidden="true">///</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Approach;
