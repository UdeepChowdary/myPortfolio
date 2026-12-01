import { useCallback, useEffect, useState } from 'react';

export const THEME_EVENT = 'portfolio:themechange';

export const THEME_COLORS = {
    dark: '#080808',
    light: '#F7F7F4',
};

export function updateThemeColor(theme) {
    if (typeof document === 'undefined') return;
    const color = THEME_COLORS[theme] || THEME_COLORS.dark;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta && document.head) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'theme-color');
        document.head.appendChild(meta);
    }
    if (meta) {
        meta.setAttribute('content', color);
    }
}

export function readTheme() {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeColor(theme);
    try {
        localStorage.setItem('theme', theme);
    } catch {
        // Storage can be unavailable (private mode / blocked cookies) — the
        // data-theme attribute still drives the UI for this session.
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
}

/**
 * Shared theme state. Every consumer stays in sync because the DOM attribute
 * is the source of truth and changes are broadcast through one event.
 */
export function useTheme() {
    const [theme, setTheme] = useState(readTheme);

    useEffect(() => {
        const sync = () => {
            const currentTheme = readTheme();
            updateThemeColor(currentTheme);
            setTheme(currentTheme);
        };

        // Sync theme-color meta tag on initial mount
        updateThemeColor(readTheme());

        window.addEventListener(THEME_EVENT, sync);
        window.addEventListener('storage', sync);
        return () => {
            window.removeEventListener(THEME_EVENT, sync);
            window.removeEventListener('storage', sync);
        };
    }, []);

    const toggleTheme = useCallback(() => {
        applyTheme(readTheme() === 'dark' ? 'light' : 'dark');
    }, []);

    return { theme, toggleTheme };
}
