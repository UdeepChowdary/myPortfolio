import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import HireMeModal from './HireMeModal';

const originalFetch = globalThis.fetch;

const fillForm = () => {
  fireEvent.change(screen.getByLabelText(/NAME/i), { target: { value: 'Alex Rivera' } });
  fireEvent.change(screen.getByLabelText(/EMAIL/i), { target: { value: 'alex@company.com' } });
  fireEvent.change(screen.getByLabelText(/WHAT ARE YOU LOOKING TO BUILD/i), {
    target: { value: 'A production AI system.' },
  });
};

describe('HireMeModal', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true });
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('exposes dialog semantics and a labelled close button', () => {
    render(<HireMeModal isOpen onClose={vi.fn()} />);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName(/Let's Build Together/i);
  });

  it('closes on Escape', () => {
    const onClose = vi.fn();
    render(<HireMeModal isOpen onClose={onClose} />);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('submits without leaving the page and shows a success state', async () => {
    const onClose = vi.fn();
    render(<HireMeModal isOpen onClose={onClose} />);
    fillForm();

    fireEvent.submit(screen.getByRole('button', { name: /send inquiry/i }).closest('form'));

    expect(await screen.findByRole('status')).toHaveTextContent(/Message received/i);
    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://formspree.io/f/xzezlong',
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('surfaces a send failure without navigating away', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
    render(<HireMeModal isOpen onClose={vi.fn()} />);
    fillForm();

    fireEvent.submit(screen.getByRole('button', { name: /send inquiry/i }).closest('form'));

    expect(await screen.findByRole('alert')).toHaveTextContent(/Could not send/i);
  });
});
