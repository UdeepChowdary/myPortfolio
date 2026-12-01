import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Navbar from './Navbar';

describe('Navbar Component', () => {
    it('renders brand logo and navigation links', () => {
        render(<Navbar />);

        expect(screen.getByText('UDEEP')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'WORK' })).toHaveAttribute('href', '#projects');
        expect(screen.getByRole('link', { name: 'ABOUT' })).toHaveAttribute('href', '#about');
        expect(screen.getByRole('link', { name: 'STACK' })).toHaveAttribute('href', '#skills');
        expect(screen.getByRole('link', { name: 'JOURNEY' })).toHaveAttribute('href', '#journey');
        expect(screen.getByRole('link', { name: 'CONTACT' })).toHaveAttribute('href', '#contact');
    });

    it('toggles mobile navigation drawer via hamburger button', async () => {
        render(<Navbar />);

        const hamburger = screen.getByRole('button', { name: /open menu/i });
        expect(hamburger).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(hamburger);
        expect(hamburger).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

        const closeHamburger = screen.getByRole('button', { name: /close menu/i });
        fireEvent.click(closeHamburger);
        await waitFor(() => {
            expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();
        });
    });

    it('opens HireMeModal when HIRE ME button is clicked', async () => {
        render(<Navbar />);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: /hire me/i }));
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.keyDown(document, { key: 'Escape' });
        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });
});
