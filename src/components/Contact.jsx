import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Eye, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import HireMeModal from './HireMeModal';
import ResumeModal from './ResumeModal';
import './Contact.css';

const HEADING_LINES = [
    { text: "LET'S", accent: false },
    { text: 'BUILD', accent: true },
    { text: 'SOMETHING', accent: false },
    { text: 'USEFUL.', accent: false },
];

const headingContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.07 },
    },
};

const headingLine = {
    hidden: { y: '105%' },
    visible: {
        y: '0%',
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
};

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const [hireMeOpen, setHireMeOpen] = useState(false);
    const [resumeOpen, setResumeOpen] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard API may be unavailable in restricted contexts.
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">
                <div className="contact-main">
                    <div className="section-header contact-section-header">
                        <span className="section-number">08</span>
                        <h2 className="sr-only">CONTACT</h2>
                        <motion.div
                            className="section-header-rule"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformOrigin: 'left' }}
                        />
                    </div>

                    <motion.h2
                        className="contact-heading"
                        variants={headingContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                    >
                        {HEADING_LINES.map((line) => (
                            <span key={line.text} className="contact-heading-mask">
                                <motion.span
                                    className={`contact-heading-line ${line.accent ? 'text-red' : ''}`}
                                    variants={headingLine}
                                >
                                    {line.text}
                                </motion.span>
                            </span>
                        ))}
                    </motion.h2>

                    <div className="contact-cta-row">
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => setHireMeOpen(true)}
                        >
                            OPEN INQUIRY FORM <Send size={15} />
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={handleCopyEmail}
                        >
                            {copied ? (
                                <>COPIED <Check size={15} /></>
                            ) : (
                                <>COPY EMAIL <Copy size={15} /></>
                            )}
                        </button>
                    </div>
                </div>
                
                <div className="contact-links">
                    <div className="contact-rule"></div>
                    <div className="contact-links-grid">
                        <div className="contact-link-cell">
                            <a href={`mailto:${PROFILE.email}`} className="contact-link">
                                <span className="link-label">
                                    EMAIL <ArrowUpRight size={12} className="link-arrow" />
                                </span>
                                <span className="link-value">{PROFILE.email}</span>
                            </a>
                        </div>
                        <div className="contact-link-cell">
                            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                                <span className="link-label">
                                    GITHUB <ArrowUpRight size={12} className="link-arrow" />
                                </span>
                                <span className="link-value">@{PROFILE.githubHandle}</span>
                            </a>
                        </div>
                        <div className="contact-link-cell">
                            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                                <span className="link-label">
                                    LINKEDIN <ArrowUpRight size={12} className="link-arrow" />
                                </span>
                                <span className="link-value">{PROFILE.name}</span>
                            </a>
                        </div>
                        <div className="contact-link-cell">
                            <a href={PROFILE.resume} download={PROFILE.resumeDownloadName} className="contact-link">
                                <span className="link-label">
                                    RESUME <ArrowUpRight size={12} className="link-arrow" />
                                </span>
                                <span className="link-value">Download PDF</span>
                            </a>
                            <button
                                type="button"
                                className="contact-inline-action"
                                onClick={() => setResumeOpen(true)}
                            >
                                <Eye size={12} /> PREVIEW IN BROWSER
                            </button>
                        </div>
                    </div>
                    <div className="contact-rule"></div>
                </div>
            </div>

            <HireMeModal isOpen={hireMeOpen} onClose={() => setHireMeOpen(false)} />
            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </section>
    );
};

export default Contact;
