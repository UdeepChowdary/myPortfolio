import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

const FOCUSABLE = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Dialog behaviour shared by the hire modal and the terminal:
 * Escape to close, focus trap, focus restore, background scroll lock.
 */
export function useModalBehavior({ isOpen, onClose, containerRef, initialFocusRef, closeOnEscape = true }) {
    // Keep the latest callbacks without re-running the effect on every render.
    const latest = useRef({ onClose, closeOnEscape });
    useEffect(() => {
        latest.current = { onClose, closeOnEscape };
    });

    const lenis = useLenis();

    useEffect(() => {
        if (!isOpen) return;

        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        lenis?.stop();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && latest.current.closeOnEscape) {
                event.preventDefault();
                latest.current.onClose?.();
                return;
            }
            if (event.key !== 'Tab' || !containerRef?.current) return;

            const nodes = [...containerRef.current.querySelectorAll(FOCUSABLE)]
                .filter((node) => node.getClientRects().length > 0);
            if (nodes.length === 0) return;

            const first = nodes[0];
            const last = nodes[nodes.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                last.focus();
                event.preventDefault();
            } else if (!event.shiftKey && document.activeElement === last) {
                first.focus();
                event.preventDefault();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        const focusTimer = setTimeout(() => {
            const target = initialFocusRef?.current
                || containerRef?.current?.querySelector(FOCUSABLE)
                || containerRef?.current;
            target?.focus?.();
        }, 0);

        return () => {
            clearTimeout(focusTimer);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            lenis?.start();
            previouslyFocused?.focus?.();
        };
    }, [isOpen, containerRef, initialFocusRef, lenis]);
}
