import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ScrambleText from './ScrambleText';

const SectionHeader = ({ number, title, srOnlyTitle = false, className = '' }) => {
    const headerRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: headerRef,
        offset: ['start end', 'end start'],
    });

    const titleX = useTransform(scrollYProgress, [0, 1], [-8, 8]);

    return (
        <div ref={headerRef} className={`section-header ${className}`.trim()}>
            <span className="section-number">
                <ScrambleText text={number} />
            </span>

            {srOnlyTitle ? (
                <h2 className="sr-only">{title}</h2>
            ) : (
                <motion.h2
                    className="section-title"
                    style={prefersReducedMotion ? undefined : { x: titleX }}
                >
                    {title}
                </motion.h2>
            )}

            <motion.div
                className="section-header-rule"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
            />
        </div>
    );
};

export default SectionHeader;
