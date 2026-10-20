// P1-03: optional, short, adaptive placement check with its own item bank. Result is an
// estimate per skill (never an official level); learners can skip it or ignore the result.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { PLACEMENT_ITEMS, PLACEMENT_LEVELS } from '@/content/placement';
import { estimatePlacement, nextPlacementStep, type PlacementAnswer } from '@/lib/placement';
import { TYPED_COURSES } from '@/content/course';
import { setAzureVoice } from '@/lib/tts';

vi.mock('@/lib/db', async (orig) => ({ ...(await orig<typeof import('@/lib/db')>()), saveProgress: vi.fn(async () => undefined), updateEvidence: vi.fn(async () => undefined), savePlacement: vi.fn(async () => undefined) }));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
beforeAll(() => setAzureVoice(false));
beforeEach(cleanup);

const ans = (level: string, skill: string, correct: boolean): PlacementAnswer => ({ id: `${level}-${skill}-${Math.random()}`, level: level as PlacementAnswer['level'], skill: skill as PlacementAnswer['skill'], correct });
const block = (level: string, right: number) =>
  PLACEMENT_ITEMS.filter((i) => i.level === level).map((i, k) => ({ id: i.id, level: i.level, skill: i.skill, correct: k < right }));

describe('placement item bank', () => {
  it('has 5 items per level covering grammar, reading and listening, with valid keys', () => {
    for (const lv of PLACEMENT_LEVELS) {
      const items = PLACEMENT_ITEMS.filter((i) => i.level === lv);
      expect(items).toHaveLength(5);
      expect(new Set(items.map((i) => i.skill))).toEqual(new Set(['grammar', 'reading', 'listening']));
      for (const i of items) {
        expect(i.item.correctIndex).toBeLessThan(i.item.options.length);
        expect(new Set(i.item.options).size).toBe(i.item.options.length);
        if (i.skill === 'listening') expect(i.item.audioText).toBeTruthy();
      }
    }
    expect(new Set(PLACEMENT_ITEMS.map((i) => i.id)).size).toBe(PLACEMENT_ITEMS.length);
  });

  it('is separate from the lesson and test banks (no shared prompt)', () => {
    const prompts = new Set<string>();
    for (const c of TYPED_COURSES)
      for (const m of c.modules) {
        for (const it of m.test.items) if (it.kind === 'mc') prompts.add(it.promptMd);
        for (const l of m.lessons) for (const b of l.blocks) if (b.type === 'exercise') for (const it of b.items) if (it.kind === 'mc') prompts.add(it.promptMd);
      }
    for (const p of PLACEMENT_ITEMS) expect(prompts.has(p.item.promptMd)).toBe(false);
  });
});

describe('adaptive engine', () => {
  it('starts with A1, climbs after ≥4/5, stops otherwise', () => {
    expect(nextPlacementStep([])).toEqual({ kind: 'block', level: 'A1' });
    expect(nextPlacementStep(block('A1', 4))).toEqual({ kind: 'block', level: 'A2' });
    expect(nextPlacementStep(block('A1', 3))).toEqual({ kind: 'done' });
    expect(nextPlacementStep([...block('A1', 5), ...block('A2', 5)])).toEqual({ kind: 'block', level: 'B1' });
    expect(nextPlacementStep([...block('A1', 5), ...block('A2', 5), ...block('B1', 5)])).toEqual({ kind: 'done' });
  });

  it('estimates per skill and overall, always as a low-confidence estimate', () => {
    expect(estimatePlacement(block('A1', 1))).toMatchObject({ overall: 'A0', course: 'A1', confidence: 'low' });
    const a2 = estimatePlacement([...block('A1', 5), ...block('A2', 2)]);
    expect(a2).toMatchObject({ overall: 'A1', course: 'A1' });
    const b1 = estimatePlacement([...block('A1', 5), ...block('A2', 5), ...block('B1', 4)]);
    expect(b1).toMatchObject({ overall: 'B1', course: 'B1' });
    const mixed = estimatePlacement([ans('A1', 'reading', true), ans('A1', 'listening', false), ans('A1', 'grammar', true), ans('A2', 'reading', true)]);
    expect(mixed.bySkill.listening).toBe('below-A1');
    expect(mixed.bySkill.reading).toBe('A2');
    expect(mixed.bySkill.speaking).toBe('not-assessed');
  });
});

describe('placement UI', () => {
  it('runs a block, shows an honest estimate and lets the learner apply or keep the level', async () => {
    const { Placement } = await import('@/features/journey/Placement');
    const onApply = vi.fn();
    render(<Placement onApply={onApply} onClose={() => {}} />);
    expect(screen.getByText(/resmî seviye değildir/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Başla/ }));
    for (const it of PLACEMENT_ITEMS.filter((i) => i.level === 'A1')) {
      fireEvent.click(await screen.findByRole('button', { name: it.item.options[it.item.correctIndex] }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
      await act(async () => new Promise((r) => setTimeout(r, 260)));
    }
    // A2 block: answer everything wrong → stop.
    for (const it of PLACEMENT_ITEMS.filter((i) => i.level === 'A2')) {
      const wrong = it.item.options.find((_, k) => k !== it.item.correctIndex)!;
      fireEvent.click(await screen.findByRole('button', { name: wrong }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
      await act(async () => new Promise((r) => setTimeout(r, 260)));
    }
    expect(await screen.findByText(/Tahminin/)).toBeInTheDocument();
    expect(screen.getByText((_, el) => el?.tagName === 'LI' && el.textContent === 'Konuşma: ölçülmedi')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /A1 kursuyla başla/ }));
    expect(onApply).toHaveBeenCalledWith(expect.objectContaining({ course: 'A1', overall: 'A1' }));
  });
});
