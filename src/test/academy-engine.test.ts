import { describe, expect, it } from 'vitest';
import { academyCatalog } from '@/academy/content';
import {
  addMinutes,
  assessLanguage,
  assessTech,
  checkLab,
  dailyPlan,
  dayKey,
  deProgress,
  dueKeys,
  emptyProgress,
  ensureTermCards,
  followUpOk,
  itProgress,
  markStep,
  mastery,
  orderQuestions,
  parseProgress,
  rateCard,
  recordAnswer,
  shuffled,
  weakTopics,
  LESSON_STEPS,
} from '@/academy/engine';
import { validateCustomer, validateFeedback } from '@/academy/ai';

const cat = academyCatalog();
const NOW = new Date('2026-10-14T09:00:00').getTime();
const DAY = 86_400_000;

describe('academy progress', () => {
  it('parses garbage safely and keeps valid parts', () => {
    expect(parseProgress(null)).toEqual(emptyProgress());
    const p = parseProgress({ v: 1, cards: { 'term:x': { ease: 2, intervalDays: 1, dueAt: 5, reps: 1, lapses: 0 }, evil: {} }, errors: [{ area: 'x' }, { area: 'tech', note: 'n', topic: 't', at: 1 }], skill: { tech: 7, lang: -1 } });
    expect(Object.keys(p.cards)).toEqual(['term:x']);
    expect(p.errors).toHaveLength(1);
    expect(p.skill).toEqual({ tech: 1, lang: 0 });
  });

  it('marks a lesson complete only after all six steps', () => {
    let p = emptyProgress();
    for (const s of LESSON_STEPS.slice(0, 5)) p = markStep(p, 'win-1', s, NOW);
    expect(p.lessons['win-1'].completedAt).toBeUndefined();
    p = markStep(p, 'win-1', 'test', NOW);
    expect(p.lessons['win-1'].completedAt).toBe(NOW);
  });

  it('term cards go through spaced repetition', () => {
    let p = ensureTermCards(emptyProgress(), ['w1-treiber', 'w1-fehlercode'], NOW);
    expect(dueKeys(p, NOW)).toHaveLength(2);
    p = rateCard(p, 'term:w1-treiber', 'good', NOW);
    expect(p.cards['term:w1-treiber'].dueAt).toBe(NOW + DAY);
    expect(dueKeys(p, NOW)).toEqual(['term:w1-fehlercode']);
    p = rateCard(p, 'term:w1-fehlercode', 'again', NOW);
    expect(p.cards['term:w1-fehlercode'].dueAt).toBe(NOW + 10 * 60_000);
  });

  it('a wrong answer becomes a repetition card for tomorrow and lowers mastery', () => {
    const q = cat.lessons[0].test[0];
    let p = recordAnswer(emptyProgress(), q, false, NOW);
    expect(p.cards[`q:${q.id}`].dueAt).toBe(NOW + DAY);
    expect(dueKeys(p, NOW)).toEqual([]);
    expect(dueKeys(p, NOW + DAY)).toEqual([`q:${q.id}`]);
    expect(weakTopics(p)).toEqual([q.topic]);
    p = recordAnswer(p, q, true, NOW + DAY);
    expect(mastery(p, q.topic)).toBe(0.5);
    expect(p.errors).toHaveLength(1);
  });

  it('known topics get harder questions first', () => {
    const qs = cat.lessons.find((l) => l.id === 'win-1')!.test;
    let p = emptyProgress();
    expect(orderQuestions(qs, p)[0].difficulty).toBe(1);
    for (let i = 0; i < 10; i++) p = recordAnswer(p, qs[0], true, NOW);
    expect(orderQuestions(qs, p)[0].difficulty).toBe(3);
  });

  it('daily plans fit 20/40/60 minutes and grow with the budget', () => {
    const p = emptyProgress();
    const sum = (b: 20 | 40 | 60) => dailyPlan(b, p, cat, NOW).reduce((s, i) => s + i.minutes, 0);
    expect(sum(20)).toBeLessThanOrEqual(20);
    expect(sum(40)).toBeLessThanOrEqual(40);
    expect(sum(60)).toBeLessThanOrEqual(60);
    expect(sum(60)).toBeGreaterThan(sum(20));
    expect(dailyPlan(40, p, cat, NOW).some((i) => i.kind === 'lab')).toBe(true);
    const withDue = ensureTermCards(p, cat.lessons[0].terms.map((t) => t.id), NOW);
    expect(dailyPlan(20, withDue, cat, NOW)[0].kind).toBe('review');
  });

  it('progress numbers start at 0 and minutes add up per day', () => {
    const p = addMinutes(addMinutes(emptyProgress(), 1, NOW), 1, NOW);
    expect(p.minutes[dayKey(NOW)]).toBe(2);
    expect(itProgress(p, cat)).toBe(0);
    expect(deProgress(p, cat)).toBe(0);
  });
});

describe('scenario assessment', () => {
  const sc = cat.scenarios.find((s) => s.id === 'sc-outlook')!;

  it('scores systematic questioning, diagnosis and penalises risky actions', () => {
    const full = assessTech(sc, new Set(sc.required), 'd1', ['a1', 'a2', 'a3']);
    expect(full.score).toBe(100);
    const risky = assessTech(sc, new Set(sc.required), 'd1', ['a1', 'a5']);
    expect(risky.risky).toEqual(['a5']);
    expect(risky.score).toBeLessThan(full.score);
    const guess = assessTech(sc, new Set(), 'd2', ['a5']);
    expect(guess.score).toBe(0);
    expect(guess.missedRequired).toEqual(sc.required);
  });

  it('language checklist is transparent', () => {
    const good = assessLanguage(
      ['Guten Morgen, seit wann tritt das Problem auf?', 'Welche Fehlermeldung wird angezeigt?', 'Könnten Sie bitte Outlook im Browser testen?', 'Ich werde die gespeicherten Anmeldeinformationen und das Kennwort prüfen.'],
      ['das Kennwort', 'die Anmeldeinformationsverwaltung', 'die Fehlermeldung'],
    );
    expect(good.checks.every((c) => c.ok)).toBe(true);
    const du = assessLanguage(['hast du dein passwort geändert'], ['das Kennwort']);
    expect(du.checks.find((c) => c.id === 'sie')!.ok).toBe(false);
    expect(du.score).toBeLessThan(50);
  });
});

describe('lab checks', () => {
  const lab = cat.labs.find((l) => l.id === 'lab-ipconfig')!;
  const out = `Ethernet-Adapter Ethernet:
   DHCP aktiviert. . . . . . . . . . : Ja
   IPv4-Adresse  . . . . . . . . . . : 10.1.0.4(Bevorzugt)
   Subnetzmaske  . . . . . . . . . . : 255.255.255.0
   DNS-Server  . . . . . . . . . . . : 168.63.129.16`;

  it('accepts German ipconfig /all output and checks the DNS answer against the output', () => {
    const r = checkLab(lab.rules, out);
    expect(Object.values(r).every(Boolean)).toBe(true);
    expect(followUpOk('ipv4-in-output', '168.63.129.16', out)).toBe(true);
    expect(followUpOk('ipv4-in-output', '8.8.8.8', out)).toBe(false);
    expect(followUpOk('ipv4-in-output', '168.63.129.1', out)).toBe(false);
  });

  it('accepts English output and flags plain ipconfig', () => {
    const en = 'DHCP Enabled. . . : Yes\nIPv4 Address. . . : 10.0.0.5\nSubnet Mask . . . : 255.255.255.0\nDNS Servers . . . : 10.0.0.1';
    expect(Object.values(checkLab(lab.rules, en)).every(Boolean)).toBe(true);
    const plain = checkLab(lab.rules, 'IPv4-Adresse . . : 10.0.0.5\nSubnetzmaske . . : 255.255.255.0');
    expect(plain.dns).toBe(false);
    expect(plain.dhcp).toBe(false);
  });

  it('mail header lab finds Received / SPF anywhere in the pasted headers', () => {
    const mh = cat.labs.find((l) => l.id === 'lab-mailheader')!;
    const hdr = 'Return-Path: <news@beispiel.at>\nReceived: from mail.beispiel.at (10.0.0.1)\nAuthentication-Results: spf=pass smtp.mailfrom=beispiel.at; dkim=pass; dmarc=pass';
    expect(Object.values(checkLab(mh.rules, hdr)).every(Boolean)).toBe(true);
    expect(checkLab(mh.rules, 'X-Received-Foo: 1').received).toBe(false);
  });

  it('AD labs accept typical PowerShell / gpresult output', () => {
    const ds = cat.labs.find((l) => l.id === 'lab-domainstatus')!;
    expect(Object.values(checkLab(ds.rules, 'Name         : CPC-lena-AB12\nDomain       : WORKGROUP\nPartOfDomain : False')).every(Boolean)).toBe(true);
    const gp = cat.labs.find((l) => l.id === 'lab-gpresult')!;
    const out = 'Microsoft (R) Windows (R) Betriebssystem - Richtlinienergebnis (RSoP)\nBENUTZEREINSTELLUNGEN\n    Angewendete Gruppenrichtlinienobjekte\n        N/A';
    expect(Object.values(checkLab(gp.rules, out)).every(Boolean)).toBe(true);
  });

  it('support labs accept systeminfo / winget / Get-PhysicalDisk output', () => {
    const si = cat.labs.find((l) => l.id === 'lab-systeminfo')!;
    expect(Object.values(checkLab(si.rules, 'Betriebssystemname: Microsoft Windows 11 Enterprise\nBetriebssystemversion: 10.0.26100 Nicht zutreffend Build 26100\nSystemstartzeit: 19.10.2026, 07:58:12')).every(Boolean)).toBe(true);
    const wg = cat.labs.find((l) => l.id === 'lab-winget')!;
    expect(Object.values(checkLab(wg.rules, 'Name             ID                     Version\n----------------------------------------------\nMicrosoft Edge   Microsoft.Edge         130.0.2849.46')).every(Boolean)).toBe(true);
    const dh = cat.labs.find((l) => l.id === 'lab-diskhealth')!;
    expect(Object.values(checkLab(dh.rules, 'FriendlyName      MediaType   HealthStatus OperationalStatus\nMsft Virtual Disk Unspecified Healthy      OK')).every(Boolean)).toBe(true);
  });

  it('number follow-up must appear in the output', () => {
    expect(followUpOk('number-in-output', '41', 'Ereignis-ID: 41')).toBe(true);
    expect(followUpOk('number-in-output', '42', 'Ereignis-ID: 41')).toBe(false);
  });
});

describe('ai validation', () => {
  const sc = cat.scenarios.find((s) => s.id === 'sc-headset')!;
  it('drops unknown or gated facts from the AI customer', () => {
    expect(validateCustomer({ reply: 'Ja.', factIds: ['code', 'nope', 'since'] }, sc, [])).toEqual({ reply: 'Ja.', factIds: ['since'] });
    expect(validateCustomer({ reply: 'Ja.', factIds: ['devmgr', 'code'] }, sc, [])!.factIds).toEqual(['devmgr', 'code']);
    expect(validateCustomer({ reply: '' }, sc, [])).toBeNull();
  });
  it('rejects incomplete feedback and filters fake corrections', () => {
    expect(validateFeedback({ technical: { rating: 3 } })).toBeNull();
    const fb = validateFeedback({
      technical: { rating: 3, summary: 'Gut.', strengths: ['a'], improve: [] },
      language: { rating: 2, level: 'B1', summary: 'Ok', corrections: [{ original: 'x', corrected: 'x' }, { original: 'Ich prüfe die Netzwerk.', corrected: 'Ich prüfe das Netzwerk.', why: 'Neutrum', whyTr: 'nötr' }], professional: [] },
    })!;
    expect(fb.language.corrections).toHaveLength(1);
    expect(fb.language.level).toBe('B1');
  });
});

it('shuffled never returns the original order for order questions', () => {
  for (const q of cat.lessons.flatMap((l) => l.test).filter((x) => x.kind === 'order')) {
    const idx = q.options.map((_, i) => i);
    expect(shuffled(idx, q.id)).not.toEqual(idx);
  }
});
