import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Footer from './Footer';
import { PROFILE } from '../data/profile';

describe('Footer Component', () => {
    it('renders brand, copyright, and social links from PROFILE', () => {
        render(<Footer />);

        expect(screen.getByText('UDEEP.')).toBeInTheDocument();
        expect(screen.getByText(new RegExp(PROFILE.name, 'i'))).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', PROFILE.github);
        expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', PROFILE.linkedin);
        expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${PROFILE.email}`);
    });

    it('renders CMD + K button when onTerminalClick is provided and invokes it', () => {
        const onTerminalClick = vi.fn();
        render(<Footer onTerminalClick={onTerminalClick} />);

        const cmdBtn = screen.getByRole('button', { name: /open command palette/i });
        fireEvent.click(cmdBtn);
        expect(onTerminalClick).toHaveBeenCalledTimes(1);
    });
});
