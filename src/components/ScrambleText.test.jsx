import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { mockReducedMotion } = vi.hoisted(() => ({
    mockReducedMotion: vi.fn(() => false),
}));

vi.mock('framer-motion', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useReducedMotion: () => mockReducedMotion(),
    };
});

import ScrambleText from './ScrambleText';
import SectionHeader from './SectionHeader';

describe('ScrambleText and SectionHeader', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        mockReducedMotion.mockReturnValue(false);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('settles on the final text after duration elapses', () => {
        render(<ScrambleText text="VERIFIED WINS" duration={320} />);

        act(() => {
            vi.advanceTimersByTime(400);
        });

        expect(screen.getByText('VERIFIED WINS')).toBeInTheDocument();
    });

    it('renders final text immediately when reduced motion is enabled', () => {
        mockReducedMotion.mockReturnValue(true);

        render(<ScrambleText text="SPEC SHEET // 2026" duration={320} />);

        expect(screen.getByText('SPEC SHEET // 2026')).toBeInTheDocument();
    });

    it('SectionHeader renders number, title, and expanding rule', () => {
        const { container } = render(<SectionHeader number="04" title="ABOUT" />);

        expect(screen.getByText('04')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'ABOUT' })).toBeInTheDocument();
        expect(container.querySelector('.section-header-rule')).toBeInTheDocument();
    });

    it('SectionHeader supports srOnlyTitle for hidden heading sections', () => {
        render(<SectionHeader number="08" title="CONTACT" srOnlyTitle />);

        const heading = screen.getByRole('heading', { name: 'CONTACT' });
        expect(heading).toHaveClass('sr-only');
    });
});
