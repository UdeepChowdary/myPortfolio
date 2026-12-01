import React from 'react';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Projects from './Projects';
import ArchitectureModal from './ArchitectureModal';
import { projectsData } from '../data/projects';

describe('Projects Component and Architecture Deep-Dive Modal', () => {
    it('renders the selected work section header and architecture buttons for all projects', () => {
        render(<Projects />);

        expect(screen.getByRole('heading', { name: /SELECTED WORK/i })).toBeInTheDocument();
        expect(screen.getByText(/01 \/ 06/i)).toBeInTheDocument();

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        expect(archButtons).toHaveLength(projectsData.length);
    });

    it('opens ArchitectureModal when an ARCHITECTURE button is clicked and displays specs and pipeline', () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        // Click OpsPilot (the first project)
        fireEvent.click(archButtons[0]);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(dialog).toHaveAttribute('aria-modal', 'true');

        // Check dialog title
        expect(within(dialog).getByRole('heading', { name: /OpsPilot/i, level: 2 })).toBeInTheDocument();

        // Check pipeline stages rendered (present in both tabs and spotlight)
        expect(within(dialog).getAllByText(/Multi-Stream Telemetry Ingestion/i).length).toBeGreaterThanOrEqual(1);
        expect(within(dialog).getByText(/ML Anomaly Detection & Forecasting/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Root Cause & Blast-Radius Synthesis/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Autonomous Remediation & Self-Healing/i)).toBeInTheDocument();

        // Check architecture specifications bullet
        expect(within(dialog).getByText(/aggregating multi-stream infrastructure telemetry/i)).toBeInTheDocument();

        // Check tradeoffs section
        expect(within(dialog).getByText(/Decoupled high-throughput telemetry ingestion/i)).toBeInTheDocument();

        // Check action buttons
        expect(within(dialog).getByRole('link', { name: /VIEW DEMO/i })).toHaveAttribute(
            'href',
            'https://github.com/UdeepChowdary/OPSPILOT_Udeep.git'
        );
        expect(within(dialog).getByRole('link', { name: /VIEW CODE/i })).toHaveAttribute(
            'href',
            'https://github.com/UdeepChowdary/OPSPILOT_Udeep.git'
        );
    });

    it('allows switching between pipeline stages in the modal', () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        fireEvent.click(archButtons[0]); // OpsPilot

        const dialog = screen.getByRole('dialog');

        // Stage 01 is active by default
        expect(within(dialog).getByText(/PHASE 01/i)).toBeInTheDocument();

        // Click stage 02 tab
        const stage2Tab = within(dialog).getByRole('tab', { name: /ML Anomaly Detection & Forecasting/i });
        fireEvent.click(stage2Tab);

        expect(within(dialog).getByText(/PHASE 02/i)).toBeInTheDocument();
        expect(within(dialog).getByText(/Runs real-time statistical inference/i)).toBeInTheDocument();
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

    it('closes the modal when pressing Escape', async () => {
        render(<Projects />);

        const archButtons = screen.getAllByRole('button', { name: /ARCHITECTURE/i });
        fireEvent.click(archButtons[1]); // DevPilot AI

        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(within(dialog).getByRole('heading', { name: /DevPilot AI/i, level: 2 })).toBeInTheDocument();

        fireEvent.keyDown(document, { key: 'Escape' });

        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('renders ArchitectureModal unit isolation correctly and gracefully handles null project', () => {
        const { rerender } = render(<ArchitectureModal project={null} isOpen={false} onClose={vi.fn()} />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

        const testProject = projectsData[2]; // Derm.AI
        rerender(<ArchitectureModal project={testProject} isOpen onClose={vi.fn()} />);
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText(/Derm\.AI/i)).toBeInTheDocument();
        expect(screen.getAllByText(/Client-Side Camera Capture/i).length).toBeGreaterThanOrEqual(1);
        expect(screen.getByText(/2nd Runner-Up · AIFT Summer Challenge 2025/i)).toBeInTheDocument();
    });
});
