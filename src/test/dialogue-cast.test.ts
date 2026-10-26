import { describe, expect, it } from 'vitest';
import { TYPED_COURSES } from '@/content/course';
import { dialogueSpeakerGender } from '@/content/speakerGenders';

const dialogues = TYPED_COURSES.flatMap((course) => course.modules.flatMap((module) =>
  module.lessons.flatMap((lesson) => lesson.blocks
    .filter((block) => block.type === 'dialogue' && block.lines.some((line) => line.speaker === 'Gülben'))
    .map((block) => ({ lessonId: lesson.id, block })))));

describe('Gülben dialogue cast', () => {
  it('audits the full course bank and uses female speakers in her scenes', () => {
    expect(dialogues.length).toBeGreaterThan(30);
    for (const { lessonId, block } of dialogues) {
      if (block.type !== 'dialogue') continue;
      for (const speaker of new Set(block.lines.map((line) => line.speaker))) {
        expect(dialogueSpeakerGender(speaker, block.lines), `${lessonId}: ${speaker}`).toBe('f');
      }
      expect(JSON.stringify(block), lessonId).not.toMatch(/\bMert\b|mein Mann|Çift, ay sonunda/);
    }
  });

  it('keeps the photographed job-ad scene and restaurant scene consistent', () => {
    const blocks = dialogues.flatMap(({ block }) => block.type === 'dialogue' ? [block] : []);
    const job = blocks.find((block) => block.lines.some((line) => line.de.startsWith('Schau mal, das Hotel am See')));
    expect(job?.lines.map((line) => line.speaker)).toEqual(['Emma', 'Gülben', 'Emma', 'Gülben', 'Emma']);
    const restaurant = blocks.find((block) => block.situation === 'Bir Gasthaus’ta');
    expect(restaurant?.lines.some((line) => line.de.includes('meine Freundin Emma ist Vegetarierin'))).toBe(true);
    const invitation = blocks.find((block) => block.lines.some((line) => line.de.includes('Und Emma?')));
    expect(invitation?.lines.some((line) => line.de.includes('Sie würde auch gern kommen, aber sie arbeitet'))).toBe(true);
  });
});
