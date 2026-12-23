import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import About from './About';

describe('About Component', () => {
    it('renders section header and statement', () => {
        render(<About />);

        expect(screen.getByText('04')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'ABOUT' })).toBeInTheDocument();
        expect(screen.getByText(/intelligent systems where machine learning meets practical software engineering/i)).toBeInTheDocument();
    });

    it('renders credentials and certifications block', () => {
        render(<About />);

        expect(screen.getByText(/CREDENTIALS & CERTIFICATIONS/i)).toBeInTheDocument();
        expect(screen.getByText(/9\.07 CGPA/i)).toBeInTheDocument();
        expect(screen.getByText('SRM University AP')).toBeInTheDocument();
        expect(screen.getByText('Google AI Professional Certificate')).toBeInTheDocument();
        expect(screen.getByText('Claude 101 & Claude Code 101')).toBeInTheDocument();
        expect(screen.getByText('Google AI Essentials')).toBeInTheDocument();
    });

    it('renders verified honors dossier cell', () => {
        render(<About />);

        expect(screen.getByText(/VERIFIED HONORS/i)).toBeInTheDocument();
        expect(screen.getByText(/IEEE Genesis Hackathon/i)).toBeInTheDocument();
    });
});
