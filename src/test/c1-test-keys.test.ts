import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// Teacher review: C1 module test items must have one clear answer, or the
// answer key must name the other correct answers.
const md = readFileSync(resolve(__dirname, '../../public/c1/modules.md'), 'utf8')

describe('C1 module test answer keys', () => {
  // The classic 100-point module tests became active chapter tests (c1-N-test-*), checked in c1-activities.test.tsx;
  // chapter 9's reading item still names dabeihätte and dabeihabe as correct.

  it('lesson 5.3 item 7 answers in a full sentence, not a bare weil clause', () => {
    const start = md.indexOf('## 📗 Lektion 5.3')
    const lesson = md.slice(start, md.indexOf('\n---', start))
    const key = lesson.slice(lesson.indexOf('**CEVAP ANAHTARI**')).split('\n').find(l => l.startsWith('7) '))
    expect(key).toMatch(/^7\) \*Der Staat sollte Freiwillige unterstützen, weil/)
  })
})
