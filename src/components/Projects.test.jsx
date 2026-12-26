import React from 'react';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Projects from './Projects';
import ArchitectureModal from './ArchitectureModal';
import { projectsData } from '../data/projects';

describe('Projects Cylinder Gallery, Inline Split Spotlight & Architecture Modal', () => {
    it('renders the selected work header and minimal clickable gallery cards for all ordered projects', () => {
        render(<Projects />);

        expect(screen.getByRole('heading', { name: /SELECTED WORK/i })).toBeInTheDocument();
        expect(screen.getByText(/01 \/ 07/i)).toBeInTheDocument();
        expect(projectsData[0].id).toBe('medlens');
        expect(projectsData[1].id).toBe('devpilot-ai');
        expect(projectsData[2].id).toBe('campushub');

        projectsData.forEach((project) => {
            expect(screen.getByRole('button', { name: new RegExp(`Inspect ${project.title} project details`, 'i') })).toBeInTheDocument();
        });
    });

    it('toggles project autoscroll between active and paused states', () => {
        render(<Projects />);

        const toggleBtn = screen.getByRole('button', { name: /pause project autoscroll/i });
        expect(toggleBtn).toHaveTextContent(/AUTO \/\/ ON/i);

        fireEvent.click(toggleBtn);
        expect(screen.getByRole('button', { name: /resume project autoscroll/i })).toHaveTextContent(/AUTO \/\/ PAUSED/i);
    });

    it('tracks project card hover without blocking when only section background is hovered', () => {
        const { container } = render(<Projects />);
        const section = container.querySelector('#projects');
        const firstCard = container.querySelector('#project-medlens');

        fireEvent.mouseEnter(section);
        expect(screen.getByRole('button', { name: /pause project autoscroll/i })).toHaveTextContent(/AUTO \/\/ ON/i);

        fireEvent.mouseEnter(firstCard);
        expect(screen.getByRole('button', { name: /pause project autoscroll/i })).toHaveTextContent(/AUTO \/\/ ON/i);
        fireEvent.mouseLeave(firstCard);
    });

    it('opens the inline split spotlight when clicking a card, pauses autoscroll, and switches projects cleanly', async () => {
        render(<Projects />);

        fireEvent.click(screen.getByRole('button', { name: /Inspect MedLens project details/i }));

        const spotlight = await screen.findByRole('region', { name: /MedLens details/i });
        expect(spotlight).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /resume project autoscroll/i })).toHaveTextContent(/AUTO \/\/ PAUSED/i);
        expect(within(spotlight).getByText(/Verification-first medicine composition analyzer/i)).toBeInTheDocument();
        expect(within(spotlight).getByRole('link', { name: /VIEW DEMO/i })).toHaveAttribute(
            'href',
            'https://med-lens-drab.vercel.app/'
        );
        expect(within(spotlight).getByRole('link', { name: /CODE/i })).toHaveAttribute(
            'href',
            'https://github.com/UdeepChowdary/MedLens'
        );

        // Step forward to DevPilot AI using header arrow (waits for AnimatePresence crossfade)
        fireEvent.click(screen.getByRole('button', { name: /Next project/i }));
        const devpilotSpotlight = await screen.findByRole('region', { name: /DevPilot AI details/i });
        expect(await within(devpilotSpotlight).findByRole('heading', { name: /DevPilot AI/i })).toBeInTheDocument();

        // Escape closes spotlight and resumes autoscroll
        fireEvent.keyDown(window, { key: 'Escape' });
        await waitFor(() => {
            expect(screen.queryByRole('region', { name: /DevPilot AI details/i })).not.toBeInTheDocument();
        });
        expect(screen.getByRole('button', { name: /pause project autoscroll/i })).toHaveTextContent(/AUTO \/\/ ON/i);
    });

    it('opens ArchitectureModal from inside the split spotlight and handles nested Escape properly', async () => {
        render(<Projects />);

        fireEvent.click(screen.getByRole('button', { name: /Inspect MedLens project details/i }));
        const spotlight = await screen.findByRole('region', { name: /MedLens details/i });

        fireEvent.click(within(spotlight).getByRole('button', { name: /ARCHITECTURE/i }));

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(within(dialog).getByRole('heading', { name: /MedLens/i, level: 2 })).toBeInTheDocument();
        expect(within(dialog).getByText(/PHASE 01/i)).toBeInTheDocument();

        const stage2Tab = within(dialog).getByRole('tab', { name: /OpenCV Preprocessing & Spatial OCR/i });
        fireEvent.click(stage2Tab);
        expect(within(dialog).getByText(/PHASE 02/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/dispatches Tesseract-OCR \/ PaddleOCR spatial token extraction/i)).toBeInTheDocument();

        // First Escape closes ArchitectureModal only; spotlight remains open behind it
        fireEvent.keyDown(document, { key: 'Escape' });
        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
        expect(screen.getByRole('region', { name: /MedLens details/i })).toBeInTheDocument();

        // Close button closes the spotlight
        fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
        await waitFor(() => {
            expect(screen.queryByRole('region', { name: /MedLens details/i })).not.toBeInTheDocument();
        });
    });

    it('renders ArchitectureModal in unit isolation for CampusHub and gracefully handles null project', () => {
        const { rerender } = render(<ArchitectureModal project={null} isOpen={false} onClose={vi.fn()} />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

        const campusHub = projectsData[2];
        rerender(<ArchitectureModal project={campusHub} isOpen onClose={vi.fn()} />);
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText(/CampusHub/i)).toBeInTheDocument();
        expect(screen.getAllByText(/Multimodal Poster Ingestion/i).length).toBeGreaterThanOrEqual(1);
    });
});
