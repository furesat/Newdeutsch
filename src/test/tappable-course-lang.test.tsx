import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveSettings: vi.fn(async () => undefined),
  saveProgress: vi.fn(async () => undefined),
  saveProfileLearningSettings: vi.fn(async () => undefined),
  upsertCards: vi.fn(async () => undefined),
}));
import { TappableText } from '@/components/ui/TappableText';
import { getCourseDictionary, getDictionary } from '@/content/course';
import { useStore } from '@/store/useStore';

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
  it('a word saved from an English lesson keeps its English meaning label', () => {
    useStore.setState((st) => ({ settings: { ...st.settings, savedWords: [], favorites: [] } }));
    render(<TappableText text="Ich trinke Wasser." lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Wasser.' }));
    fireEvent.click(screen.getByRole('button', { name: /Hazneye ekle/ }));
    const saved = useStore.getState().settings.savedWords.find((w) => w.de === 'das Wasser');
    expect(saved?.tr).toBe('the water');
    expect(saved?.meaningLang).toBe('en');
  });
  it('the English dictionary stays separate', () => {
    expect(getCourseDictionary('en').some((e) => e.tr === 'the water')).toBe(true);
    expect(getDictionary().some((e) => e.tr === 'the water')).toBe(false);
  });
});
