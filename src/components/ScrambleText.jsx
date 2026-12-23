import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const SCRAMBLE_CHARS = '0123456789ABCDEF#/+*';

const ScrambleText = ({ text, as = 'span', className = '', duration = 320 }) => {
    const prefersReducedMotion = useReducedMotion();
    const elementRef = useRef(null);
    const hasPlayedRef = useRef(false);
    const [displayText, setDisplayText] = useState(text);

    useEffect(() => {
        if (prefersReducedMotion) return;

        const node = elementRef.current;
        if (!node || typeof IntersectionObserver === 'undefined') return;

        let intervalId = null;

        const startDecode = () => {
            if (hasPlayedRef.current) return;
            hasPlayedRef.current = true;

            const totalLength = text.length;
            if (totalLength === 0) return;

            const stepMs = 24;
            const steps = Math.max(1, Math.round(duration / stepMs));
            let currentStep = 0;

            intervalId = setInterval(() => {
                currentStep += 1;
                const progress = currentStep / steps;
                const lockedCount = Math.floor(progress * totalLength);

                if (progress >= 1) {
                    clearInterval(intervalId);
                    intervalId = null;
                    setDisplayText(text);
                    return;
                }

                let next = '';
                for (let i = 0; i < totalLength; i += 1) {
                    const ch = text[i];
                    if (i < lockedCount || ch === ' ' || ch === '/' || ch === '·') {
                        next += ch;
                    } else {
                        next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                    }
                }
                setDisplayText(next);
            }, stepMs);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    startDecode();
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(node);

        return () => {
            observer.disconnect();
            if (intervalId !== null) {
                clearInterval(intervalId);
            }
        };
    }, [text, duration, prefersReducedMotion]);

    const Tag = as;
    const renderedText = prefersReducedMotion ? text : displayText;

    return (
        <Tag ref={elementRef} className={className} aria-label={text}>
            {renderedText}
        </Tag>
    );
};

export default ScrambleText;
