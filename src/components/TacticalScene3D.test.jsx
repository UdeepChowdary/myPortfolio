import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TacticalScene3D from './TacticalScene3D';

describe('TacticalScene3D Component', () => {
    it('mounts safely and degrades gracefully when WebGL is unavailable (e.g. jsdom)', () => {
        const { container } = render(<TacticalScene3D />);

        const stage = container.querySelector('.tactical-scene-3d');
        expect(stage).toBeInTheDocument();
        expect(stage).toHaveAttribute('aria-hidden', 'true');
    });
});
