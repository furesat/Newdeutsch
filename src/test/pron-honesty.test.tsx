// §7.2: an acoustic Azure analysis and an approximate word match are different measurements
// and must be labelled differently.
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PronunciationFeedback, type PronunciationPracticeState } from '@/components/ui/PronunciationPractice';

const base: PronunciationPracticeState = { supported: true, listening: false, analyzing: false, result: null, azureResult: null, azureError: false, score: null, scoreKind: null, practice: async () => {} };
afterEach(cleanup);

describe('pronunciation score labels', () => {
  it('word-match fallback is labelled approximate, without "perfect pronunciation" praise or stars', () => {
    render(<PronunciationFeedback state={{ ...base, score: 95, scoreKind: 'word-match' }} />);
    expect(screen.getByText(/Yaklaşık uyum/)).toBeInTheDocument();
    expect(screen.getByText(/ses analizi değil/i)).toBeInTheDocument();
    expect(screen.queryByText(/Mükemmel telaffuz/)).toBeNull();
    expect(screen.queryByLabelText(/yıldız/)).toBeNull();
  });

  it('Azure acoustic analysis keeps its pronunciation label', () => {
    render(<PronunciationFeedback state={{ ...base, score: 92, scoreKind: 'azure' }} />);
    expect(screen.getByText(/Azure telaffuz analizi/)).toBeInTheDocument();
    expect(screen.getByText(/Mükemmel telaffuz/)).toBeInTheDocument();
  });

  it('no score: says so and that the lesson can continue', () => {
    render(<PronunciationFeedback state={{ ...base, azureError: true }} />);
    expect(screen.getByText(/dersi yine de tamamlayabilirsin/i)).toBeInTheDocument();
  });
});
