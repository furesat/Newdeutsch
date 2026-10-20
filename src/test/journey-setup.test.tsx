import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { JourneySetup } from '@/features/journey/JourneySetup';
import { DeinWeg } from '@/features/journey/DeinWeg';
import { backfillJourney } from '@/lib/journey';
import type { JourneyProfile } from '@/types/journey';

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const next = () => click('Devam');

describe('Onboarding v2 steps', () => {
  it('walks country → goal → level → exam → dates → profession → specialization → contexts', () => {
    const onDone = vi.fn();
    render(<JourneySetup initial={backfillJourney('p1', { level: 'A1', dailyGoalMinutes: 20 })} onDone={onDone} />);
    expect(screen.getByRole('button', { name: 'Devam' })).toBeDisabled();
    click('Avusturya');
    next();
    click('İş / nitelikli çalışma');
    click('Günlük hayat');
    expect(screen.getByText('Ana hedef')).toBeInTheDocument();
    next();
    click('A2 — temel üstü');
    next();
    expect(screen.queryByRole('button', { name: /DTZ/ })).toBeNull();
    expect(screen.queryByRole('button', { name: 'İsviçre dil kanıtı' })).toBeNull();
    click('ÖIF B1 (entegrasyon sınavı)');
    next();
    fireEvent.change(screen.getByLabelText('Sınav tarihi'), { target: { value: '2030-05-02' } });
    next();
    click('Otel / resepsiyon / turizm');
    next();
    click('Resepsiyon');
    next();
    click('Telefonda');
    click('E-postada');
    click('Kaydet ve yolumu göster');
    const j = onDone.mock.calls[0][0] as JourneyProfile;
    expect(j).toMatchObject({
      destinationCountry: 'AT',
      primaryGoal: 'skilled-work',
      secondaryGoals: ['daily-life'],
      currentLevel: 'A2',
      targetLevel: 'B1',
      examProvider: 'oeif',
      examId: 'oeif-b1',
      examDate: '2030-05-02',
      professionTrack: 'hotel',
      specialization: 'rezeption',
      workContexts: ['phone', 'email'],
      journeyStage: 'pre-exam',
    });
    expect(j.needsSetup).toBeUndefined();
  });

  it('skipping the profession ends the flow; unsure level stays A1 and is flagged', () => {
    const onDone = vi.fn();
    render(<JourneySetup initial={backfillJourney('p1', {})} onDone={onDone} includeDailyGoal />);
    click('Henüz karar vermedim');
    next();
    click('Sadece sınav');
    next();
    click('Emin değilim');
    expect(screen.getByText(/Şimdilik A1/)).toBeInTheDocument();
    next();
    click('Goethe A1');
    next();
    next();
    click('Şimdi değil');
    next();
    click(/30 dakika/);
    click('Kaydet ve yolumu göster');
    const j = onDone.mock.calls[0][0] as JourneyProfile;
    expect(j).toMatchObject({ currentLevel: 'A1', levelUnsure: true, examId: 'goethe-a1', dailyGoalMinutes: 30, workContexts: [] });
    expect(j.professionTrack).toBeUndefined();
  });

  it('B2 and C1 choices say honestly what content exists (audit §3.4)', () => {
    render(<JourneySetup initial={backfillJourney('p1', {})} onDone={vi.fn()} />);
    click('Henüz karar vermedim');
    next();
    click('Sadece sınav');
    next();
    click('B2 — iyi orta');
    expect(screen.getByText(/B2 için ayrı bir kurs henüz yok/)).toBeInTheDocument();
    click(/^C1/);
    expect(screen.getByText(/C1 modüllerinin yalnızca ilki/)).toBeInTheDocument();
  });

  it('Dein Weg shows the route, facts and only non-empty rails', () => {
    const j: JourneyProfile = {
      ...backfillJourney('p1', { dailyGoalMinutes: 20 }),
      needsSetup: undefined,
      destinationCountry: 'AT',
      primaryGoal: 'skilled-work',
      currentLevel: 'A2',
      targetLevel: 'B1',
      examId: 'goethe-b1',
      examProvider: 'goethe',
      examDate: '2026-10-20',
      professionTrack: 'pflege',
    };
    render(<DeinWeg journey={j} today={new Date(2026, 9, 6)} />);
    expect(screen.getByText(/Türkiye → Avusturya → Hemşirelik/)).toBeInTheDocument();
    expect(screen.getByText('Goethe B1 · 14 gün sonra')).toBeInTheDocument();
    expect(screen.getByText(/Sınavın yakın/)).toBeInTheDocument();
    expect(screen.getByText('11 dk')).toBeInTheDocument();
    expect(screen.getByText(/özel içerik henüz yok/)).toBeInTheDocument();
  });
});
