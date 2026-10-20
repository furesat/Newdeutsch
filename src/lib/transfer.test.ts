import { describe, expect, it } from 'vitest';
import { COURSE_A2 } from '@/content/a2';
import { mistakeId } from './mistakes';
import { transferItemFor } from './transfer';

const lesson = COURSE_A2.modules[0].lessons[0];
const items = lesson.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []));

describe('transfer item for a fixed mistake', () => {
  it('picks a different item from the same lesson, same kind when possible, deterministic per seed', () => {
    const wrong = items.find((i) => i.kind === 'mc') ?? items[0];
    const t1 = transferItemFor({ id: 'm1', item: wrong, ref: lesson.id }, 7)!;
    expect(t1).toBeTruthy();
    expect(mistakeId(t1.item)).not.toBe(mistakeId(wrong));
    expect(items).toContainEqual(t1.item);
    if (items.filter((i) => i.kind === wrong.kind).length > 1) expect(t1.item.kind).toBe(wrong.kind);
    expect(transferItemFor({ id: 'm1', item: wrong, ref: lesson.id }, 7)).toEqual(t1);
    expect(t1.ref).toBe(lesson.id);
  });

  it('module test mistakes draw from the module test and its lessons', () => {
    const m = COURSE_A2.modules[0];
    const t = transferItemFor({ id: 'q', item: m.test.items[0], ref: m.id }, 1)!;
    expect(mistakeId(t.item)).not.toBe(mistakeId(m.test.items[0]));
  });

  it('no ref or unknown ref → none', () => {
    expect(transferItemFor({ id: 'x', item: items[0], ref: undefined }, 1)).toBeNull();
    expect(transferItemFor({ id: 'x', item: items[0], ref: 'exam' }, 1)).toBeNull();
  });
});
