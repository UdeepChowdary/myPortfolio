import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { journeyData } from '../data/journey';
import './JourneyTimeline.css';

const JourneyTimeline = () => {
    const timelineRef = useRef(null);
    // Reverse the data to show newest first, as that is standard for editorial timelines
    const sortedData = [...journeyData].reverse();

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 75%', 'end 75%'],
    });

    return (
        <section id="journey" className="journey-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-number">06</span>
                    <h2 className="section-title">JOURNEY</h2>
                    <motion.div
                        className="section-header-rule"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left' }}
                    />
                </div>

                <div className="timeline-container" ref={timelineRef}>
                    <div className="timeline-line">
                        <motion.div
                            className="timeline-line-fill"
                            style={{ scaleY: scrollYProgress }}
                            aria-hidden="true"
                        />
                    </div>
                    
                    <div className="timeline-events">
                        {sortedData.map((item) => (
                            <motion.div
                                key={item.id}
                                className="timeline-event"
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="timeline-node" />
                                <div className="timeline-meta-col">
                                    <div className="timeline-date">{item.dateRange}</div>
                                    {item.type && (
                                        <span className="timeline-type">{item.type}</span>
                                    )}
                                </div>
                                <div className="timeline-content">
                                    <h3 className="timeline-title">{item.title}</h3>
                                    <div className="timeline-subtitle">{item.subtitle}</div>
                                    <p className="timeline-description">{item.description}</p>
                                    
                                    {item.highlights && item.highlights.length > 0 && (
                                        <div className="timeline-highlights">
                                            {item.highlights.map((highlight, idx) => (
                                                <div key={idx} className="timeline-highlight">
                                                    <span className="highlight-bullet">+</span>
                                                    <span>{highlight}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {item.skills && item.skills.length > 0 && (
                                        <div className="timeline-skills">
                                            {item.skills.map((skill) => (
                                                <span key={skill} className="timeline-skill-tag">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JourneyTimeline;
