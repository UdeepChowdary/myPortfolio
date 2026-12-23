import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Hero from './Hero';

describe('Hero Component', () => {
    it('renders candidate role, name headings, highlights dock, and primary CTA links', () => {
        render(<Hero />);

        expect(screen.queryByText('AI / ML ENGINEER')).not.toBeInTheDocument();
        expect(screen.getByText('UDEEP')).toBeInTheDocument();
        expect(screen.getByText('CHOWDARY')).toBeInTheDocument();
        expect(screen.getByText('NARIPEDDI')).toBeInTheDocument();
        expect(screen.getByText(/9\.07 CGPA · SRM AP/i)).toBeInTheDocument();
        expect(screen.getByText(/IEEE 1st Place Winner/i)).toBeInTheDocument();
        expect(screen.getByText(/MedLens · DevPilot AI · CampusHub/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /view work/i })).toHaveAttribute('href', '#projects');
        expect(screen.getByRole('button', { name: /resume/i })).toBeInTheDocument();
    });

    it('opens ResumeModal when Resume button is clicked, and closes on Escape or close button', () => {
        render(<Hero />);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

        const resumeBtn = screen.getByRole('button', { name: /resume/i });
        fireEvent.click(resumeBtn);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(screen.getByText('RESUME PREVIEW')).toBeInTheDocument();

        const closeBtn = screen.getByRole('button', { name: /close dialog/i });
        fireEvent.click(closeBtn);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

        fireEvent.click(resumeBtn);
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders command palette trigger when onTerminalClick is provided and handles click', () => {
        const onTerminalClick = vi.fn();
        render(<Hero onTerminalClick={onTerminalClick} />);

        const cmdKButton = screen.getByRole('button', { name: /open command palette/i });
        expect(cmdKButton).toBeInTheDocument();

        fireEvent.click(cmdKButton);
        expect(onTerminalClick).toHaveBeenCalledTimes(1);
    });

    it('triggers onTerminalClick when Cmd+K or Ctrl+K is pressed', () => {
        const onTerminalClick = vi.fn();
        render(<Hero onTerminalClick={onTerminalClick} />);

        fireEvent.keyDown(window, { key: 'k', metaKey: true });
        expect(onTerminalClick).toHaveBeenCalledTimes(1);

        fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
        expect(onTerminalClick).toHaveBeenCalledTimes(2);
    });
});
