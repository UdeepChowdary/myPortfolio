import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Contact from './Contact';

describe('Contact Component unit tests', () => {
  it('renders contact heading and statement', () => {
    render(<Contact />);
    expect(screen.getByText("LET'S")).toBeInTheDocument();
    expect(screen.getByText("BUILD")).toBeInTheDocument();
    expect(screen.getByText("SOMETHING")).toBeInTheDocument();
    expect(screen.getByText("USEFUL.")).toBeInTheDocument();
  });

  it('applies the accent colour to the highlighted word', () => {
    render(<Contact />);
    expect(screen.getByText('BUILD')).toHaveClass('text-red');
  });

  it('renders all direct contact channels with correct destinations', () => {
    render(<Contact />);

    // Check Email link
    const emailLink = screen.getByRole('link', { name: /udeepchowdary06@gmail\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:udeepchowdary06@gmail.com');

    // Check GitHub link
    const githubLink = screen.getByRole('link', { name: /@UdeepChowdary/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/UdeepChowdary');

    // Check LinkedIn link
    const linkedinLink = screen.getByRole('link', { name: /Udeep Chowdary Naripeddi/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/udeep-chowdary-naripeddi-99908627b');

    // Check Resume download link
    const resumeLink = screen.getByRole('link', { name: /Download PDF/i });
    expect(resumeLink).toHaveAttribute('href', '/UdeepChowdaryNaripeddi_resume.pdf');
    expect(resumeLink).toHaveAttribute('download', 'UdeepChowdaryNaripeddi_Resume.pdf');
  });

  it('opens HireMeModal and ResumeModal from contact actions and copies email', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(<Contact />);

    // Copy email button
    const copyBtn = screen.getByRole('button', { name: /copy email/i });
    fireEvent.click(copyBtn);
    expect(writeText).toHaveBeenCalledWith('udeepchowdary06@gmail.com');
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /copied/i })).toBeInTheDocument();
    });

    // Open inquiry form modal
    fireEvent.click(screen.getByRole('button', { name: /open inquiry form/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Open resume preview modal
    fireEvent.click(screen.getByRole('button', { name: /preview in browser/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('RESUME PREVIEW')).toBeInTheDocument();
  });
});
