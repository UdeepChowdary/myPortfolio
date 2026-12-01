import React from 'react';
import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { Github, ExternalLink, GitCommit } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import './GithubStats.css';

const GithubStats = () => {
    const { theme } = useTheme();

    // Editorial Redline palette for calendar blocks
    const selectTheme = {
        light: ['#EEEEEA', '#FCA5A5', '#EF4444', '#B91C1C', '#D71920'],
        dark: ['#171717', '#450A0A', '#7F1D1D', '#B91C1C', '#FF2B2B'],
    };

    return (
        <section id="github" className="github-section">
            <div className="container">
                {/* 07 SECTION HEADER */}
                <div className="section-header">
                    <span className="section-number">07</span>
                    <h2 className="section-title">GITHUB HEATMAP</h2>
                    <motion.div
                        className="section-header-rule"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left' }}
                    />
                </div>

                {/* EDITORIAL ACTIVITY DOSSIER */}
                <motion.div
                    className="github-dossier"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* DOSSIER HEADER BAR */}
                    <div className="github-topbar">
                        <div className="github-identity">
                            <Github size={16} className="github-icon" />
                            <span className="github-handle">{PROFILE.githubHandle.toUpperCase()}</span>
                            <span className="github-sep">/</span>
                            <span className="github-sub">COMMIT TELEMETRY</span>
                        </div>

                        <div className="github-actions">
                            <span className="github-status">
                                <span className="github-pulse-dot" />
                                LIVE FEED
                            </span>
                            <a 
                                href={PROFILE.github} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="github-link-btn"
                                aria-label="Visit GitHub Profile"
                            >
                                PROFILE <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>

                    {/* HEATMAP CALENDAR WRAPPER */}
                    <div className="github-calendar-wrapper">
                        <GitHubCalendar 
                            username={PROFILE.githubHandle} 
                            colorScheme={theme === 'light' ? 'light' : 'dark'}
                            theme={selectTheme}
                            blockSize={13}
                            blockMargin={4}
                            fontSize={12}
                        />
                    </div>

                    {/* DOSSIER FOOTER METADATA */}
                    <div className="github-footer-bar">
                        <div className="github-footer-item">
                            <GitCommit size={14} className="text-red" />
                            <span>SOURCE REPOSITORIES &amp; OPEN CODE</span>
                        </div>
                        <div className="github-footer-item meta-right">
                            <span>YEAR-ROUND ENGINEERING ACTIVITY</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default GithubStats;
