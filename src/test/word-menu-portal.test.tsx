import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TappableText } from '@/components/ui/TappableText';

afterEach(cleanup);

// Cam kartları backdrop-filter kullanır: fixed menü kartın içinde kalırsa yalnız balon kararır.
describe('word menu', () => {
  it('opens outside the tapped bubble (portal to body)', () => {
    const { container } = render(
      <div data-testid="bubble">
        <TappableText text="Ich trinke Wasser." lang="en" />
      </div>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Wasser.' }));
    const closers = screen.getAllByRole('button', { name: /kapat|close|schließen/i });
    expect(closers.length).toBeGreaterThan(0);
    for (const el of closers) {
      expect(container.contains(el)).toBe(false);
      expect(document.body.contains(el)).toBe(true);
    }
  });
});
