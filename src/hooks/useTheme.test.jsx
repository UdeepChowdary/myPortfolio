import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import { useTheme, THEME_EVENT, THEME_COLORS, updateThemeColor } from './useTheme';

function TestConsumer() {
    const { theme, toggleTheme } = useTheme();
    return (
        <div>
            <span data-testid="theme-val">{theme}</span>
            <button onClick={toggleTheme}>Toggle</button>
        </div>
    );
}

describe('useTheme hook and dynamic meta theme-color', () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.setAttribute('data-theme', 'dark');
        const existingMeta = document.querySelector('meta[name="theme-color"]');
        if (existingMeta) {
            existingMeta.remove();
        }
    });

    it('creates and sets meta theme-color tag to #080808 for dark theme', () => {
        updateThemeColor('dark');
        const meta = document.querySelector('meta[name="theme-color"]');
        expect(meta).not.toBeNull();
        expect(meta?.getAttribute('content')).toBe('#080808');
    });

    it('sets meta theme-color tag to #F7F7F4 for light theme', () => {
        updateThemeColor('light');
        const meta = document.querySelector('meta[name="theme-color"]');
        expect(meta).not.toBeNull();
        expect(meta?.getAttribute('content')).toBe('#F7F7F4');
    });

    it('updates meta theme-color dynamically on toggleTheme', () => {
        render(<TestConsumer />);
        const meta = document.querySelector('meta[name="theme-color"]');
        expect(meta?.getAttribute('content')).toBe('#080808');

        fireEvent.click(screen.getByRole('button', { name: /toggle/i }));

        expect(screen.getByTestId('theme-val').textContent).toBe('light');
        expect(document.documentElement).toHaveAttribute('data-theme', 'light');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#F7F7F4');

        fireEvent.click(screen.getByRole('button', { name: /toggle/i }));

        expect(screen.getByTestId('theme-val').textContent).toBe('dark');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#080808');
    });

    it('reacts to external custom theme event and storage event', () => {
        render(<TestConsumer />);

        act(() => {
            document.documentElement.setAttribute('data-theme', 'light');
            window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: 'light' }));
        });

        expect(screen.getByTestId('theme-val').textContent).toBe('light');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#F7F7F4');

        act(() => {
            document.documentElement.setAttribute('data-theme', 'dark');
            window.dispatchEvent(new Event('storage'));
        });

        expect(screen.getByTestId('theme-val').textContent).toBe('dark');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#080808');
    });
});

describe('index.html SEO & Schema.org JSON-LD', () => {
    const htmlPath = path.resolve(__dirname, '../../index.html');
    const htmlContent = fs.readFileSync(htmlPath, 'utf-8');

    it('has meta theme-color in index.html head', () => {
        expect(htmlContent).toContain('<meta name="theme-color" content="#080808" />');
    });

    it('has valid Schema.org JSON-LD script', () => {
        const match = htmlContent.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
        expect(match).not.toBeNull();

        const json = JSON.parse(match[1]);
        expect(json['@context']).toBe('https://schema.org');
        expect(json['@graph']).toBeInstanceOf(Array);

        const person = json['@graph'].find((item) => item['@type'] === 'Person');
        const website = json['@graph'].find((item) => item['@type'] === 'WebSite');

        expect(person).toBeDefined();
        expect(website).toBeDefined();

        // Person verification
        expect(person.name).toBe('Udeep Chowdary Naripeddi');
        expect(person.jobTitle).toBe('AI & Machine Learning Engineer');
        expect(person.url).toBe('https://udeepchowdary.vercel.app/');
        expect(person.sameAs).toEqual([
            'https://github.com/UdeepChowdary',
            'https://www.linkedin.com/in/udeep-chowdary-naripeddi-99908627b',
        ]);
        expect(person.alumniOf).toBe('SRM University AP');
        expect(person.knowsAbout).toEqual([
            'Artificial Intelligence',
            'Machine Learning',
            'Computer Vision',
            'RAG',
            'Full Stack Development',
        ]);
        expect(person.awards).toEqual([
            '1st Place (AI/ML Track) IEEE Genesis Hackathon 2026',
            '2nd Runner-Up AIFT Summer Challenge 2025',
        ]);

        // WebSite verification
        expect(website.name).toBe('Udeep Chowdary Naripeddi');
        expect(website.url).toBe('https://udeepchowdary.vercel.app/');
    });
});
