import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { awardsData } from '../data/awards';
import ScrambleText from './ScrambleText';
import './AwardsStrip.css';

const AwardsStrip = () => {
    const lenis = useLenis();

    const jumpToProject = (event, projectId) => {
        const target = document.getElementById(`project-${projectId}`);
        if (!target) return;

        event.preventDefault();
        if (lenis) {
            lenis.scrollTo(target, { offset: -96, duration: 1.2 });
        } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.history.replaceState(null, '', `#project-${projectId}`);
    };

    return (
        <section className="awards-strip" aria-labelledby="awards-strip-title">
            <h2 className="sr-only" id="awards-strip-title">Awards</h2>
            <div className="awards-inner">
                <div className="awards-label">
                    <span className="awards-label-dot" aria-hidden="true" />
                    <ScrambleText text="VERIFIED WINS" />
                </div>

                <ul className="awards-list">
                    {awardsData.map((award, index) => (
                        <motion.li
                            key={award.id}
                            className="award"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 + index * 0.08, ease: 'easeOut' }}
                        >
                            <a
                                className="award-link"
                                href={`#project-${award.projectId}`}
                                data-cursor-label="JUMP"
                                onClick={(event) => jumpToProject(event, award.projectId)}
                            >
                                <span className="award-rank">
                                    {award.rank} <span className="award-year">{award.year}</span>
                                </span>
                                <span className="award-body">
                                    <span className="award-competition">
                                        {award.competition}
                                        <ArrowUpRight size={13} className="award-arrow" aria-hidden="true" />
                                    </span>
                                    <span className="award-detail">
                                        {award.detail} · {award.project}
                                    </span>
                                </span>
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default AwardsStrip;
