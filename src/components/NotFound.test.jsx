import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import NotFound from './NotFound';

describe('NotFound Component', () => {
    it('renders editorial 404 status and return link', () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );

        expect(screen.getByText(/\[ERR\.404\] \/\/ ROUTE NOT FOUND/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'PAGE NOT FOUND.' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /return to index/i })).toHaveAttribute('href', '/');
    });
});
