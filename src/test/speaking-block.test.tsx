import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SpeakingBlockView } from '@/features/lesson/blocks';
import { COURSE } from '@/content/course';
import type { SpeakingBlock } from '@/types/content';

describe('SpeakingBlockView — Almanca + Türkçe model cümleler', () => {
  it('"Almanca = Türkçe" biçimini Almanca ve Türkçe olarak ayrı gösterir', () => {
    const block: SpeakingBlock = {
      type: 'speaking',
      prompt: 'Tanış',
      modelPhrases: ['Wie heißt du? = Adın ne?'],
    };
    render(<SpeakingBlockView block={block} />);
    expect(screen.getByText('Wie heißt du?')).toBeInTheDocument();
    expect(screen.getByText('Adın ne?')).toBeInTheDocument();
  });

  it('A1 müfredatındaki tüm konuşma model cümleleri Türkçe çeviri (" = ") içerir', () => {
    const missing: string[] = [];
    for (const m of COURSE.modules) {
      for (const lesson of m.lessons) {
        for (const block of lesson.blocks) {
          if (block.type !== 'speaking') continue;
          for (const phrase of block.modelPhrases) {
            if (!phrase.includes(' = ')) missing.push(`${lesson.id}: ${phrase}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('sayı belirten konuşma yönergelerinde model cümle sayısı yönergeyle uyumludur', () => {
    const expectedCounts = new Map<string, number>([
      ['m03-l1', 5],
      ['m07-l1', 4],
      ['m07-l2', 5],
      ['m08-l1', 5],
      ['m09-l1', 4],
      ['m10-l3', 4],
      ['m11-l1', 6],
    ]);

    for (const m of COURSE.modules) {
      for (const lesson of m.lessons) {
        const expected = expectedCounts.get(lesson.id);
        if (!expected) continue;

        const speakingBlocks = lesson.blocks.filter((block): block is SpeakingBlock => block.type === 'speaking');
        expect(speakingBlocks, `${lesson.id} konuşma bloğu bulunmalı`).toHaveLength(1);
        expect(speakingBlocks[0].modelPhrases, `${lesson.id} model cümle sayısı`).toHaveLength(expected);
      }
    }
  });

});
