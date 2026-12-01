import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import './About.css';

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
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-number">04</span>
                    <h2 className="section-title">ABOUT</h2>
                    <motion.div
                        className="section-header-rule"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left' }}
                    />
                </div>

                <div className="grid-12">
                    <motion.div
                        className="about-statement-col"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h3 className="about-statement">
                            I build intelligent systems where machine learning meets practical software engineering.
                        </h3>
                    </motion.div>
                    <motion.div
                        className="about-text-col"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <p className="about-paragraph">
                            I am an Applied AI Engineer and Computer Science undergraduate at SRM University AP. 
                            My focus lies in building scalable, real-time AI systems—ranging from autonomous AIOps 
                            engines capable of predictive anomaly detection to sophisticated learning support platforms 
                            that analyze emotional telemetry.
                        </p>
                        <p className="about-paragraph">
                            With a strong foundation in Deep Learning, Computer Vision, and RAG architectures, 
                            I bridge the gap between advanced research models and production-ready web applications. 
                            I deliver robust full-stack solutions using Python, React, Next.js, and modern cloud infrastructures, 
                            ensuring intelligent technologies are both accessible and highly performant.
                        </p>

                        <div className="about-achievements">
                            <span className="about-achievements-label">CREDENTIALS &amp; CERTIFICATIONS</span>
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
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
