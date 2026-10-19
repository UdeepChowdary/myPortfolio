import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Contact from './Contact';

// Mock global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('Contact Component unit tests', () => {
  it('renders contact heading and statement', () => {
    render(<Contact />);
    expect(screen.getByText("LET'S")).toBeInTheDocument();
    expect(screen.getByText("BUILD")).toBeInTheDocument();
    expect(screen.getByText("SOMETHING")).toBeInTheDocument();
    expect(screen.getByText("USEFUL.")).toBeInTheDocument();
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
});
