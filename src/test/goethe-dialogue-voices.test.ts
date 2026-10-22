import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/speakerPool', () => ({ fetchSpeech: vi.fn(async () => new Blob(['x'])) }));
import { fetchSpeech } from '@/lib/speakerPool';
import { playGoethe } from '@/features/goethe/audio';
import { dialogueTurns } from '@/lib/dialogueTurns';
import { GOETHE_B1_TESTS } from '@/content/goetheB1';
import { speakerGender } from '@/content/speakerGenders';

class AudioTrack {
  onplaying?: () => void;
  onended?: () => void;
  onerror?: () => void;
  pause = vi.fn();
  removeAttribute = vi.fn();
  play() {
    this.onplaying?.();
    queueMicrotask(() => this.onended?.());
    return Promise.resolve();
  }
}
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('Audio', AudioTrack);
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();
});
afterEach(() => vi.unstubAllGlobals());

const FEMALE = /Katja|Louisa|Amala|Tanja/;
const MALE = /Conrad|Killian|Christoph|Ralf/;

describe('Goethe dialogues: one voice per speaker', () => {
  it('splits "Name: …" scripts into turns and ignores single colons', () => {
    expect(dialogueTurns('Lukas: Hallo! Eva: Hi. Lukas: Wie geht es? Eva: Gut.')).toEqual([
      { speaker: 'Lukas', text: 'Hallo!' },
      { speaker: 'Eva', text: 'Hi.' },
      { speaker: 'Lukas', text: 'Wie geht es?' },
      { speaker: 'Eva', text: 'Gut.' },
    ]);
    expect(dialogueTurns('Achtung: Der Zug fährt heute von Gleis 3. Hinweis: Bitte einsteigen.')).toBeNull();
    expect(dialogueTurns('Hallo Eva, hier ist Jana. Ich habe eine Frage.')).toBeNull();
  });

  it('every B1 conversation and discussion is read by at least two voices', () => {
    for (const t of GOETHE_B1_TESTS)
      for (const n of [3, 4]) {
        const part = t.parts.find((p) => p.module === 'hearing' && p.part === n)!;
        for (const b of part.blocks) {
          const turns = dialogueTurns(b.audio!);
          expect(turns, `${t.number} Hören ${n}`).not.toBeNull();
          expect(new Set(turns!.map((x) => x.speaker)).size).toBeGreaterThanOrEqual(2);
          for (const x of turns!) expect(speakerGender(x.speaker), x.speaker).toBeDefined();
        }
      }
  });

  it('plays each turn with the speaker’s voice, labels not spoken, one start', async () => {
    const start = vi.fn();
    await playGoethe(
      'Frau Brandt: Ist hier noch frei? Herr Yıldız: Ja, bitte. Frau Brandt: Danke schön. Herr Yıldız: Gern.',
      true,
      new AbortController().signal,
      start,
    );
    const calls = vi.mocked(fetchSpeech).mock.calls;
    const voiceOf = (text: string) => calls.find(([t]) => t === text)?.[1] ?? '';
    expect(voiceOf('Ist hier noch frei?')).toMatch(FEMALE);
    expect(voiceOf('Ja, bitte.')).toMatch(MALE);
    expect(voiceOf('Danke schön.')).toBe(voiceOf('Ist hier noch frei?'));
    expect(calls.some(([t]) => t.includes('Frau Brandt'))).toBe(false);
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('device speech (one voice) still names each speaker', async () => {
    const spoken: string[] = [];
    class Utterance {
      lang = '';
      rate = 1;
      voice = null;
      onstart: (() => void) | null = null;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(public text: string) {}
    }
    vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
    vi.stubGlobal('speechSynthesis', {
      getVoices: () => [],
      cancel: vi.fn(),
      speak: (u: Utterance) => {
        spoken.push(u.text);
        u.onstart?.();
        queueMicrotask(() => u.onend?.());
      },
    });
    await playGoethe('Herr Moser: Guten Tag. Frau Lechner: Hallo. Herr Moser: Wie geht es? Frau Lechner: Gut.', false, new AbortController().signal);
    expect(spoken).toEqual(['Herr Moser: Guten Tag.', 'Frau Lechner: Hallo.', 'Herr Moser: Wie geht es?', 'Frau Lechner: Gut.']);
    expect(fetchSpeech).not.toHaveBeenCalled();
  });

  it('a moderator and two guests get three different voices', async () => {
    await playGoethe(
      'Moderatorin: Willkommen. Frau Wenzel: Danke. Herr Hansen: Gern. Moderatorin: Erste Frage? Frau Wenzel: Ja. Herr Hansen: Nein.',
      true,
      new AbortController().signal,
    );
    const voices = new Set(vi.mocked(fetchSpeech).mock.calls.map(([, v]) => v));
    expect(voices.size).toBe(3);
  });
});
