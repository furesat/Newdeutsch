import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TappableText } from '@/components/ui/TappableText';
import { getCourseDictionary, getDictionary } from '@/content/course';

afterEach(cleanup);

describe('word popups follow the course language', () => {
  it('English lessons show the English meaning', () => {
    render(<TappableText text="Ich trinke Wasser." lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Wasser.' }));
    expect(screen.getByText('the water')).toBeInTheDocument();
  });
  it('Turkish lessons keep the Turkish dictionary', () => {
    render(<TappableText text="Ich trinke Wasser." />);
    fireEvent.click(screen.getByRole('button', { name: 'Wasser.' }));
    expect(screen.queryByText('the water')).not.toBeInTheDocument();
  });
  it('the English dictionary stays separate', () => {
    expect(getCourseDictionary('en').some((e) => e.tr === 'the water')).toBe(true);
    expect(getDictionary().some((e) => e.tr === 'the water')).toBe(false);
  });
});
