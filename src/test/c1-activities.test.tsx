import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { parseC1Activities, outputReady, wordCount, type C1Activity, type C1ActivityProgress } from '@/content/c1activities';
import { parseC1 } from '@/content/c1';
import { parseLessonSections } from '@/content/c1sections';
import { C1Activities } from '@/features/c1/Activities';
import { C1_COPY } from '@/features/c1/copy';
import C1LessonPage from '@/pages/C1LessonPage';
import { useStore } from '@/store/useStore';
import { defaultProgress, defaultSettings } from '@/types/progress';
import { buildFeedbackPrompt } from '@/lib/labFeedback';
import { LIVE_SCENARIOS, buildLiveInstruction } from '@/content/speaking/liveScenarios';

const data = parseC1(readFileSync('public/c1/modules.md', 'utf8'));
const choice: C1Activity = { id: 'c1-ui-choice', kind: 'choice', title: 'Anlam kontrolü', prompt: 'Sonucu seç.', options: ['Yanlış sonuç', 'Doğru sonuç'], correct: 1, explanation: 'Koşul yerine gelmeden sonuç kesinleşmiyor.' };
const output: C1Activity = { id: 'c1-ui-output', kind: 'output', title: 'Üretim görevi', prompt: 'Almanca açıkla.', modelDe: 'Das ist eine mögliche Antwort.', rubric: ['Koşulu belirttim.', 'Net sonuç verdim.'], minWords: 10 };
const fixture = { ...data[0], lessons: [{ ...data[0].lessons[0], id: 'c1-ui-lesson', bodyMd: `🎯 **Mikro-hedef:** Anlama.\n✍️ **ALIŞTIRMALAR**\n1. Boşluğu doldur.\n\n**CEVAP ANAHTARI**\n1) Geheimlösung\n\n\`\`\`c1-activity\n${JSON.stringify(choice)}\n\`\`\`` }] };
vi.mock('@/content/c1', async (original) => ({ ...await original<typeof import('@/content/c1')>(), useC1: () => ({ loading: false, modules: [fixture] }) }));
vi.mock('@/features/speaking/AiFeedback', () => ({ AiFeedback: () => null }));
vi.mock('@/features/speaking/useTimedRecording', () => ({ useTimedRecording: () => ({ status: 'idle', micError: false, start: vi.fn(), stop: vi.fn(), release: vi.fn() }) }));

beforeEach(() => {
  useStore.setState({
    progress: { ...defaultProgress, c1Activities: {} }, settings: { ...defaultSettings, activeProfileId: 'p_furkan' },
    saveC1Activity: (profileId, id, value) => {
      if (useStore.getState().settings.activeProfileId !== profileId) return;
      useStore.setState((s) => ({ progress: { ...s.progress, c1Activities: { ...s.progress.c1Activities, [id]: value } } }));
    },
    setLessonStep: vi.fn(), markActiveToday: vi.fn(), completeLesson: vi.fn(),
  });
});

describe('C1 chapter content and contracts', () => {
  // Chapters rewritten as active courses (docs/C1_ACTIVE_COURSE.md); chapter 3+ follow one at a time.
  const ACTIVE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  it.each(ACTIVE)('chapter %i: 15 unique lesson activities and 3 final tasks without blank placeholders', (n) => {
    const c = n - 1;
    const lessons = data[c].lessons.map((l) => parseC1Activities(l.bodyMd));
    const final = parseC1Activities(data[c].testMd);
    expect(lessons.every((l) => !l.invalid && l.activities.length === 5)).toBe(true);
    expect(final.invalid).toBe(false);
    expect(final.activities).toHaveLength(3);
    const all = [...lessons.flatMap((l) => l.activities), ...final.activities];
    expect(new Set(all.map((a) => a.id)).size).toBe(18);
    expect(data[c].lessons.every((l) => !l.bodyMd.includes('______'))).toBe(true);
    expect(all.every((a) => a.id.startsWith(`c1-${n}-`))).toBe(true);
    for (const a of all) {
      if (a.kind === 'output') expect(wordCount(a.modelDe!)).toBeGreaterThanOrEqual(a.minWords!);
      if (a.scenarioId) expect(LIVE_SCENARIOS.some((s) => s.id === a.scenarioId)).toBe(true);
    }
  });
  it.each(ACTIVE)('chapter %i keeps all activities in active section renderers', (n) => {
    for (const l of data[n - 1].lessons) {
      const activities = parseLessonSections(l.bodyMd).flatMap((s) => parseC1Activities(s.md).activities);
      expect(activities).toHaveLength(5);
      expect(activities.map((a) => a.kind)).toEqual(['choice', 'choice', 'output', 'output', 'output']);
    }
  });
  it('rejects corrupt, duplicate and incomplete activity blocks', () => {
    const block = (v: unknown) => `\`\`\`c1-activity\n${JSON.stringify(v)}\n\`\`\``;
    expect(parseC1Activities(block({ ...choice, correct: 9 })).invalid).toBe(true);
    expect(parseC1Activities(block({ ...output, rubric: [] })).invalid).toBe(true);
    expect(parseC1Activities(block(choice) + block(choice)).invalid).toBe(true);
    expect(parseC1Activities('```c1-activity\n{bad}\n```').invalid).toBe(true);
    expect(parseC1Activities('```c1-activity\n{}').invalid).toBe(true);
  });
  it('requires a different revision, sufficient words and every self-check', () => {
    const first = 'Ich sehe das anders weil wir zuerst die Angaben prüfen müssen.';
    const revision = 'Aus meiner Sicht müssen wir zuerst prüfen ob die Angaben vollständig vorliegen.';
    const p: C1ActivityProgress = { answer: first, revision, checked: [true, true], completed: false };
    expect(outputReady(output, p)).toBe(true);
    expect(outputReady(output, { ...p, revision: first })).toBe(false);
    expect(outputReady(output, { ...p, checked: [true] })).toBe(false);
    expect(outputReady(output, { ...p, revision: 'Zu kurz.' })).toBe(false);
  });
  it('uses formal task context without changing the hotel default', () => {
    const p = buildFeedbackPrompt({ kind: 'explain', context: 'c1', title: 'Formelle E-Mail', points: ['Sie'] }, 'Sehr geehrte Damen und Herren');
    expect(p).toContain('formelle E-Mail = Sie');
    expect(p).toContain('schriftliche Antwort');
    expect(p).not.toContain('Korrigiere NIE du/ihr zu Sie');
    expect(buildFeedbackPrompt({ kind: 'explain', title: 'Hotel', points: [] })).toContain('Korrigiere NIE du/ihr zu Sie');
    for (const s of LIVE_SCENARIOS.filter((s) => s.id.startsWith('live-c1-'))) {
      expect(buildLiveInstruction(s)).toContain('C1-Rollenspiel');
      expect(buildLiveInstruction(s)).toContain('benutze du');
    }
  });
  it('has matching UI copy keys in all three languages', () => {
    expect(Object.keys(C1_COPY.tr).sort()).toEqual(Object.keys(C1_COPY.de).sort());
    expect(Object.keys(C1_COPY.tr).sort()).toEqual(Object.keys(C1_COPY.en).sort());
  });
});

describe('C1 active learning flow', () => {
  it('asks the learner to retry wrong comprehension answers and restores completion', () => {
    const view = render(<C1Activities activities={[choice]} />);
    fireEvent.click(screen.getByLabelText('Yanlış sonuç'));
    fireEvent.click(screen.getByRole('button', { name: 'Cevabımı kontrol et' }));
    expect(useStore.getState().progress.c1Activities?.[choice.id].completed).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Yeniden dene' }));
    fireEvent.click(screen.getByLabelText('Doğru sonuç'));
    fireEvent.click(screen.getByRole('button', { name: 'Cevabımı kontrol et' }));
    expect(useStore.getState().progress.c1Activities?.[choice.id].completed).toBe(true);
    view.unmount();
    render(<C1Activities activities={[choice]} />);
    expect(screen.getByText('Görev tamamlandı')).toBeInTheDocument();
    expect(screen.getByLabelText('Doğru sonuç')).toBeChecked();
  });
  it('hides the model until production and requires revision before completion', () => {
    render(<C1Activities activities={[output]} />);
    expect(screen.queryByText(output.modelDe!)).not.toBeInTheDocument();
    const first = 'Ich sehe das anders weil wir zuerst die Angaben prüfen müssen.';
    fireEvent.change(screen.getByLabelText('Almanca cevabın'), { target: { value: first } });
    fireEvent.click(screen.getByRole('button', { name: 'Cevabımı kontrol et' }));
    expect(screen.getByText(output.modelDe!)).toBeInTheDocument();
    expect(useStore.getState().progress.c1Activities?.[output.id].completed).toBe(false);
    fireEvent.change(screen.getByLabelText('Düzeltilmiş Almanca cevabın'), { target: { value: first } });
    fireEvent.click(screen.getByLabelText('Koşulu belirttim.'));
    fireEvent.click(screen.getByLabelText('Net sonuç verdim.'));
    expect(screen.getByRole('button', { name: 'Düzeltilmiş cevabı kaydet' })).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Düzeltilmiş Almanca cevabın'), { target: { value: 'Aus meiner Sicht sollten wir zunächst prüfen ob die vollständigen Angaben vorliegen.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Düzeltilmiş cevabı kaydet' }));
    expect(useStore.getState().progress.c1Activities?.[output.id].completed).toBe(true);
  });
  it('does not show a listening transcript before the learner chooses to reveal it', () => {
    render(<C1Activities activities={[{ ...choice, listen: true, stimulusDe: 'Ein unbekannter Hörtext.' }]} />);
    expect(screen.queryByText('Ein unbekannter Hörtext.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Dinleme metnini göster' }));
    expect(screen.getByText('Ein unbekannter Hörtext.')).toBeInTheDocument();
  });
  it('keeps the controlled-exercise key hidden next to an activity', () => {
    render(<MemoryRouter initialEntries={['/c1/lesson/c1-ui-lesson']}><Routes><Route path="/c1/lesson/:lessonId" element={<C1LessonPage />} /></Routes></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: /Devam/ }));
    expect(screen.getByText(/Boşluğu doldur/)).toBeInTheDocument();
    expect(screen.queryByText(/Geheimlösung/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Cevapları göster/ }));
    expect(screen.getByText(/Geheimlösung/)).toBeInTheDocument();
  });
  it('blocks finishing a lesson before its active activity is complete', () => {
    render(<MemoryRouter initialEntries={['/c1/lesson/c1-ui-lesson']}><Routes><Route path="/c1/lesson/:lessonId" element={<C1LessonPage />} /></Routes></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: /Devam/ }));
    expect(screen.getByRole('button', { name: /Dersi tamamla/ })).toBeDisabled();
    fireEvent.click(screen.getByLabelText('Doğru sonuç'));
    fireEvent.click(screen.getByRole('button', { name: 'Cevabımı kontrol et' }));
    expect(screen.getByRole('button', { name: /Dersi tamamla/ })).toBeEnabled();
  });
});
