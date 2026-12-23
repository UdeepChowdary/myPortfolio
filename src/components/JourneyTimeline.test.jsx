import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import JourneyTimeline from './JourneyTimeline';

describe('JourneyTimeline Component unit tests', () => {
  it('renders section headers and chronological vertical timeline', () => {
    const { container } = render(<JourneyTimeline />);
    expect(screen.getByRole('heading', { name: /JOURNEY/i })).toBeInTheDocument();
    expect(screen.getByText('06')).toBeInTheDocument();
    expect(container.querySelector('.timeline-line')).toBeInTheDocument();
  });

  it('renders all key narrative milestones including KalCouncil leadership', () => {
    render(<JourneyTimeline />);
    
    // Check SRM AP education milestone
    expect(screen.getByRole('heading', { name: /SRM University AP/i })).toBeInTheDocument();
    expect(screen.getByText(/B\.Tech in CSE/i)).toBeInTheDocument();

    // Check Derm-AI AIFT milestone
    expect(screen.getByRole('heading', { name: /AIFT Summer Challenge 2025/i })).toBeInTheDocument();

    // Check IEEE Genesis Hackathon 2026 (September 2026)
    expect(screen.getByRole('heading', { name: /IEEE Genesis Hackathon 2026/i })).toBeInTheDocument();
    expect(screen.getByText('September 2026')).toBeInTheDocument();

    // Check KalCouncil President milestone (Dec 2026 – Present)
    expect(screen.getByRole('heading', { name: /KalCouncil \(Kalvium Student Council\)/i })).toBeInTheDocument();
    expect(screen.getByText('Dec 2026 – Present')).toBeInTheDocument();

    // Removed non-active program applications
    expect(screen.queryByRole('heading', { name: /GSSoC/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /OSCI/i })).not.toBeInTheDocument();
  });
});
