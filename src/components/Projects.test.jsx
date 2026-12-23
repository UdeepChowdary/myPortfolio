import React from 'react';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Projects from './Projects';
import ArchitectureModal from './ArchitectureModal';
import { projectsData } from '../data/projects';

describe('Projects Component and Architecture Deep-Dive Modal', () => {
    it('renders the selected work section header and architecture buttons for all ordered projects', () => {
        render(<Projects />);

        expect(screen.getByRole('heading', { name: /SELECTED WORK/i })).toBeInTheDocument();
        expect(screen.getByText(/01 \/ 07/i)).toBeInTheDocument();
        expect(projectsData[0].id).toBe('medlens');
        expect(projectsData[1].id).toBe('devpilot-ai');
        expect(projectsData[2].id).toBe('campushub');

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        expect(archButtons).toHaveLength(projectsData.length);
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

        // Section background hover does not pause toggle text or alter card mount
        fireEvent.mouseEnter(section);
        expect(screen.getByRole('button', { name: /pause project autoscroll/i })).toHaveTextContent(/AUTO \/\/ ON/i);

        // Hovering a specific card leaves toggle intact (pauses only while pointer rests on card)
        fireEvent.mouseEnter(firstCard);
        expect(screen.getByRole('button', { name: /pause project autoscroll/i })).toHaveTextContent(/AUTO \/\/ ON/i);
        fireEvent.mouseLeave(firstCard);
    });

    it('opens ArchitectureModal when MedLens ARCHITECTURE button is clicked and displays specs and pipeline', () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        // Click MedLens (the 1st flagship project)
        fireEvent.click(archButtons[0]);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(dialog).toHaveAttribute('aria-modal', 'true');

        expect(within(dialog).getByRole('heading', { name: /MedLens/i, level: 2 })).toBeInTheDocument();
        expect(within(dialog).getAllByText(/Multimodal Intake & Manual Grounding/i).length).toBeGreaterThanOrEqual(1);
        expect(within(dialog).getByText(/OpenCV Preprocessing & Spatial OCR/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Canonical INN Normalization & Provenance RAG/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Confidence Verification & Regimen Safety/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Dual Next\.js 16 \+ FastAPI verification pipeline/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/zero-mock verification boundary/i)).toBeInTheDocument();

        expect(within(dialog).getByRole('link', { name: /VIEW DEMO/i })).toHaveAttribute(
            'href',
            'https://med-lens-drab.vercel.app/'
        );
        expect(within(dialog).getByRole('link', { name: /VIEW CODE/i })).toHaveAttribute(
            'href',
            'https://github.com/UdeepChowdary/MedLens'
        );
    });

    it('allows switching between pipeline stages in the modal', () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        fireEvent.click(archButtons[0]); // MedLens

        const dialog = screen.getByRole('dialog');
        expect(within(dialog).getByText(/PHASE 01/i)).toBeInTheDocument();

        const stage2Tab = within(dialog).getByRole('tab', { name: /OpenCV Preprocessing & Spatial OCR/i });
        fireEvent.click(stage2Tab);

        expect(within(dialog).getByText(/PHASE 02/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/dispatches Tesseract-OCR \/ PaddleOCR spatial token extraction/i)).toBeInTheDocument();
    });

    it('closes the modal when clicking the close button', async () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        fireEvent.click(archButtons[0]);

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        const closeBtn = screen.getByRole('button', { name: /Close dialog/i });
        fireEvent.click(closeBtn);

        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('opens DevPilot AI v4.0 modal and closes when pressing Escape', async () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        fireEvent.click(archButtons[1]); // DevPilot AI

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(within(dialog).getByRole('heading', { name: /DevPilot AI/i, level: 2 })).toBeInTheDocument();
        expect(within(dialog).getByRole('link', { name: /VIEW DEMO/i })).toHaveAttribute(
            'href',
            'https://www.devpilotai.app'
        );

        fireEvent.keyDown(document, { key: 'Escape' });

        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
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
