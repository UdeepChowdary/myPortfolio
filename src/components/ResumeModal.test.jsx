import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ResumeModal from './ResumeModal';
import { PROFILE } from '../data/profile';

describe('ResumeModal Component', () => {
    it('does not render dialog content when isOpen is false', () => {
        render(<ResumeModal isOpen={false} onClose={vi.fn()} />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders with correct dialog semantics and accessible title', () => {
        render(<ResumeModal isOpen={true} onClose={vi.fn()} />);
        const dialog = screen.getByRole('dialog');
        expect(dialog).toBeInTheDocument();
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveAccessibleName(/RESUME PREVIEW/i);
    });

    it('renders preview iframe with PDF toolbar parameters and accessible title', () => {
        render(<ResumeModal isOpen={true} onClose={vi.fn()} />);
        const iframe = screen.getByTitle('Resume PDF Preview');
        expect(iframe).toBeInTheDocument();
        expect(iframe).toHaveAttribute(
            'src',
            `${PROFILE.resume}#toolbar=0&navpanes=0&scrollbar=0`
        );
    });

    it('renders action links with correct attributes for download and new tab', () => {
        render(<ResumeModal isOpen={true} onClose={vi.fn()} />);

        const downloadLinks = screen.getAllByRole('link', { name: /download pdf/i });
        expect(downloadLinks.length).toBeGreaterThanOrEqual(1);
        expect(downloadLinks[0]).toHaveAttribute('href', PROFILE.resume);
        expect(downloadLinks[0]).toHaveAttribute('download', PROFILE.resumeDownloadName);

        const newTabLink = screen.getByRole('link', { name: /open in new tab/i });
        expect(newTabLink).toHaveAttribute('href', PROFILE.resume);
        expect(newTabLink).toHaveAttribute('target', '_blank');
        expect(newTabLink).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('calls onClose when close button is clicked', () => {
        const onClose = vi.fn();
        render(<ResumeModal isOpen={true} onClose={onClose} />);

        const closeButton = screen.getByRole('button', { name: /close dialog/i });
        fireEvent.click(closeButton);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when Escape key is pressed', () => {
        const onClose = vi.fn();
        render(<ResumeModal isOpen={true} onClose={onClose} />);

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('displays candidate metadata in modal footer', () => {
        render(<ResumeModal isOpen={true} onClose={vi.fn()} />);
        expect(screen.getByText(PROFILE.name)).toBeInTheDocument();
        expect(screen.getByText(PROFILE.role)).toBeInTheDocument();
        expect(screen.getByText(PROFILE.resumeDownloadName)).toBeInTheDocument();
    });
});
