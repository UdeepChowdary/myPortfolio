import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Terminal from './Terminal';

describe('Terminal Component unit tests', () => {
  it('does not render when isOpen is false', () => {
    render(<Terminal isOpen={false} onClose={vi.fn()} onOpen={vi.fn()} />);
    expect(screen.queryByText(/Welcome to UdeepOS/i)).not.toBeInTheDocument();
  });

  it('renders Welcome header and prompt when isOpen is true', async () => {
    render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
    expect(screen.getByText(/Welcome to UdeepOS v1.0.0/i)).toBeInTheDocument();
    expect(screen.getByText(/visitor@udeep-portfolio/i)).toBeInTheDocument();
  });

  it('executes help command correctly', async () => {
    render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
    const input = screen.getByRole('textbox');
    
    // Simulate user typing "help" and hitting enter
    fireEvent.change(input, { target: { value: 'help' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    // Verify terminal prints commands guide
    expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();
  });

  it('clears history when "clear" command is executed', () => {
    render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
    const input = screen.getByRole('textbox');

    // Verify welcome text initially present
    expect(screen.getByText(/Welcome to UdeepOS v1.0.0/i)).toBeInTheDocument();

    // Type "clear" and hit enter
    fireEvent.change(input, { target: { value: 'clear' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    // Verify welcome text is cleared
    expect(screen.queryByText(/Welcome to UdeepOS v1.0.0/i)).not.toBeInTheDocument();
  });

  it('calls onClose when "exit" command is executed', () => {
    const mockClose = vi.fn();
    render(<Terminal isOpen={true} onClose={mockClose} onOpen={vi.fn()} />);
    const input = screen.getByRole('textbox');

    // Type "exit" and hit enter
    fireEvent.change(input, { target: { value: 'exit' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  // ============================================
  // COMMAND HISTORY NAVIGATION (Arrow Up / Down)
  // ============================================
  describe('Command History Navigation', () => {
    it('cycles backwards through executed commands with ArrowUp and stays at oldest', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // Submit multiple commands
      fireEvent.change(input, { target: { value: 'whoami' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      fireEvent.change(input, { target: { value: 'skills' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      fireEvent.change(input, { target: { value: 'ls' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // ArrowUp: 1st press -> latest command "ls"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('ls');

      // ArrowUp: 2nd press -> previous command "skills"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('skills');

      // ArrowUp: 3rd press -> oldest command "whoami"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('whoami');

      // ArrowUp: 4th press at oldest -> stays "whoami"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('whoami');
    });

    it('cycles forward with ArrowDown and restores the user draft', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      fireEvent.change(input, { target: { value: 'whoami' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      fireEvent.change(input, { target: { value: 'ls' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // User types an uncommitted draft
      fireEvent.change(input, { target: { value: 'my draft cmd' } });

      // ArrowUp -> "ls"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('ls');

      // ArrowUp -> "whoami"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('whoami');

      // ArrowDown -> "ls"
      fireEvent.keyDown(input, { key: 'ArrowDown', code: 'ArrowDown' });
      expect(input.value).toBe('ls');

      // ArrowDown past latest -> restores draft
      fireEvent.keyDown(input, { key: 'ArrowDown', code: 'ArrowDown' });
      expect(input.value).toBe('my draft cmd');

      // ArrowDown again -> remains on draft
      fireEvent.keyDown(input, { key: 'ArrowDown', code: 'ArrowDown' });
      expect(input.value).toBe('my draft cmd');
    });

    it('returns to an empty string when moving past latest command if no draft was typed', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      fireEvent.change(input, { target: { value: 'help' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Input is currently empty
      expect(input.value).toBe('');

      // ArrowUp -> "help"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('help');

      // ArrowDown past latest -> empty string
      fireEvent.keyDown(input, { key: 'ArrowDown', code: 'ArrowDown' });
      expect(input.value).toBe('');
    });

    it('ignores empty and whitespace-only commands from history', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // Submit real command
      fireEvent.change(input, { target: { value: 'matrix' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Submit empty command
      fireEvent.change(input, { target: { value: '' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Submit whitespace-only command
      fireEvent.change(input, { target: { value: '   ' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // ArrowUp should recall "matrix" and not blank lines
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('matrix');

      // Press ArrowUp again: should remain "matrix" (no other items)
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('matrix');
    });

    it('retains and navigates history in Python mode', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // Enter Python mode
      fireEvent.change(input, { target: { value: 'python' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Submit python expression
      fireEvent.change(input, { target: { value: 'x = 10' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Press ArrowUp -> recalls "x = 10"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('x = 10');

      // Press ArrowUp again -> recalls "python"
      fireEvent.keyDown(input, { key: 'ArrowUp', code: 'ArrowUp' });
      expect(input.value).toBe('python');
    });
  });

  // ============================================
  // TAB AUTO-COMPLETION
  // ============================================
  describe('Tab Auto-Completion', () => {
    it('prevents default focus shift when Tab is pressed', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      fireEvent.change(input, { target: { value: 'who' } });
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      input.dispatchEvent(tabEvent);

      expect(tabEvent.defaultPrevented).toBe(true);
    });

    it('auto-completes command names with a single match', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      const testCases = [
        { input: 'wh', expected: 'whoami' },
        { input: 'hel', expected: 'help' },
        { input: 'sn', expected: 'snake' },
        { input: 'mat', expected: 'matrix' },
        { input: 'py', expected: 'python' },
        { input: 'cle', expected: 'clear' },
        { input: 'rep', expected: 'repo' },
        { input: 'ex', expected: 'exit' },
      ];

      for (const { input: typed, expected } of testCases) {
        fireEvent.change(input, { target: { value: typed } });
        fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
        expect(input.value).toBe(expected);
      }
    });

    it('does not complete when multiple command matches exist', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // "s" matches both "skills" and "snake"
      fireEvent.change(input, { target: { value: 's' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('s');
    });

    it('auto-completes filenames for commands with file arguments', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // "cat ab" -> "cat about_me.txt"
      fireEvent.change(input, { target: { value: 'cat ab' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('cat about_me.txt');

      // "cat pro" -> "cat projects.txt"
      fireEvent.change(input, { target: { value: 'cat pro' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('cat projects.txt');

      // "cd sec" -> "cd secrets"
      fireEvent.change(input, { target: { value: 'cd sec' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('cd secrets');
    });

    it('auto-completes files inside subdirectories after cd', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // Navigate to secrets
      fireEvent.change(input, { target: { value: 'cd secrets' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Auto-complete passcode.txt inside /secrets
      fireEvent.change(input, { target: { value: 'cat pass' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('cat passcode.txt');
    });

    it('does not autocomplete shell commands in Python mode', () => {
      render(<Terminal isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);
      const input = screen.getByRole('textbox');

      // Enter python mode
      fireEvent.change(input, { target: { value: 'python' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

      // Tab should not autocomplete "wh" to "whoami" in Python mode
      fireEvent.change(input, { target: { value: 'wh' } });
      fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
      expect(input.value).toBe('wh');
    });
  });
});
