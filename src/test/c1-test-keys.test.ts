import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// Teacher review: C1 module test items must have one clear answer, or the
// answer key must name the other correct answers.
const md = readFileSync(resolve(__dirname, '../../public/c1/modules.md'), 'utf8')

function testSection(n: number): string {
  const start = md.indexOf(`## 📝 MODÜL ${n} TESTİ`)
  expect(start).toBeGreaterThan(-1)
  const end = md.indexOf('\n---', start)
  return md.slice(start, end)
}

describe('C1 module test answer keys', () => {
  // Module 2's classic 100-point test became the active chapter test (c1-2-test-*), checked in c1-activities.test.tsx.

  it('module 8 item 6 keeps every adjective of the original sentence', () => {
    const key = testSection(8).split('\n').find(l => l.startsWith('6) '))
    expect(key).toBeDefined()
    expect(key).toMatch(/gut/)
    expect(key).toMatch(/teuer/)
    expect(key).toMatch(/beliebt/)
  })

  it('module 9 item 6 names the indicative form as also acceptable', () => {
    expect(testSection(9)).toMatch(/6\) .*dabeihätte.*dabeihabe/)
  })

  it('lesson 5.3 item 7 answers in a full sentence, not a bare weil clause', () => {
    const start = md.indexOf('## 📗 Lektion 5.3')
    const lesson = md.slice(start, md.indexOf('\n---', start))
    const key = lesson.slice(lesson.indexOf('**CEVAP ANAHTARI**')).split('\n').find(l => l.startsWith('7) '))
    expect(key).toMatch(/^7\) \*Der Staat sollte Freiwillige unterstützen, weil/)
  })
})
