// IT-Techniker Akademie: content integrity + server-only guard.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { academyCatalog } from '@/academy/content';
import { customerReply, fold } from '@/academy/engine';

const cat = academyCatalog();

describe('academy catalog', () => {
  it('has unique ids across lessons, terms, questions, scenarios, labs', () => {
    const ids = [
      ...cat.lessons.map((l) => l.id),
      ...cat.lessons.flatMap((l) => l.terms.map((t) => t.id)),
      ...cat.lessons.flatMap((l) => l.test.map((q) => q.id)),
      ...cat.scenarios.map((s) => s.id),
      ...cat.labs.map((l) => l.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('ships ready modules 1–6 (Windows 11, Netzwerk, Entra ID, Microsoft 365, AD, Support); the rest are planned', () => {
    const ready = cat.modules.filter((m) => m.status === 'ready').map((m) => m.id);
    expect(ready).toEqual(['m1-windows', 'm2-network', 'm3-entra', 'm4-m365', 'm5-ad', 'm6-support']);
    for (const m of cat.modules) {
      if (m.status === 'ready') expect(m.lessonIds.length).toBeGreaterThanOrEqual(3);
      else expect(m.lessonIds).toEqual([]);
      for (const id of m.lessonIds) expect(cat.lessons.find((l) => l.id === id)?.moduleId).toBe(m.id);
    }
    expect(cat.modules).toHaveLength(7);
  });

  it('every lesson has all six stages with real content', () => {
    for (const l of cat.lessons) {
      expect(l.verstehen.de.length, l.id).toBeGreaterThanOrEqual(4);
      expect(l.verstehen.tr.length, l.id).toBe(l.verstehen.de.length);
      expect(l.terms.length, l.id).toBeGreaterThanOrEqual(10);
      expect(l.terms.length, l.id).toBeLessThanOrEqual(15);
      for (const t of l.terms) {
        expect(t.de && t.tr && t.example && t.exampleTr, t.id).toBeTruthy();
        expect(t.tr).not.toBe(t.de);
      }
      expect(l.praxis.steps.length, l.id).toBeGreaterThanOrEqual(3);
      for (const s of l.praxis.steps) expect(s.options.filter((o) => o.correct), `${l.id}/${s.id}`).toHaveLength(1);
      expect(cat.scenarios.some((s) => s.id === l.scenarioId), l.id).toBe(true);
      for (const id of l.labIds) expect(cat.labs.some((x) => x.id === id), id).toBe(true);
      expect(l.test.length, l.id).toBeGreaterThanOrEqual(6);
      expect(new Set(l.test.map((q) => q.kind)).size, l.id).toBeGreaterThanOrEqual(3);
      for (const q of l.test) {
        if (q.kind === 'order') expect(q.options.length, q.id).toBeGreaterThanOrEqual(3);
        else expect(q.answer! >= 0 && q.answer! < q.options.length, q.id).toBe(true);
        if (q.kind === 'spot') expect(q.context, q.id).toBeTruthy();
      }
    }
  });

  it('teaches the AD DS vs. Entra ID difference explicitly', () => {
    const l = cat.lessons.find((x) => x.id === 'entra-1')!;
    expect(l.table?.head.join(' ')).toMatch(/Active Directory Domain Services.*Entra ID/);
    expect(l.verstehen.de.join(' ')).toMatch(/nicht „AD in der Cloud“/);
  });

  it('scenarios are consistent and regexes compile', () => {
    for (const s of cat.scenarios) {
      const ids = new Set(s.facts.map((f) => f.id));
      for (const r of s.required) expect(ids.has(r), `${s.id}:${r}`).toBe(true);
      for (const f of s.facts) {
        if (f.after) expect(ids.has(f.after), `${s.id}:${f.id}`).toBe(true);
        for (const t of f.triggers) expect(() => new RegExp(t, 'i')).not.toThrow();
        // Triggers are matched against folded input → no umlauts/ß/uppercase in patterns.
        for (const t of f.triggers) expect(t, `${s.id}:${f.id}`).toBe(t.toLowerCase().replace(/[äöüß]/g, '?') === t ? t : '');
      }
      expect(s.diagnoses.filter((d) => d.correct)).toHaveLength(1);
      expect(s.actions.some((a) => a.kind === 'good')).toBe(true);
      expect(s.actions.some((a) => a.kind === 'risky')).toBe(true);
      expect(s.opening).not.toMatch(/\bdu\b/i);
    }
    for (const l of cat.labs) for (const r of l.rules) expect(() => new RegExp(r.pattern, 'i')).not.toThrow();
  });

  // Natural technician questions must reach the facts a systematic diagnosis needs (deterministic customer).
  const SAMPLE: Record<string, Record<string, string>> = {
    'sc-outlook': { since: 'Seit wann tritt das Problem auf?', error: 'Welche Fehlermeldung wird angezeigt?', pwchange: 'Haben Sie in letzter Zeit Ihr Kennwort geändert?', owa: 'Könnten Sie bitte testen, ob Outlook im Browser funktioniert?' },
    'sc-headset': { since: 'Seit wann funktioniert das Headset nicht?', 'other-device': 'Funktioniert das Headset an einem anderen Laptop?', devmgr: 'Öffnen Sie bitte den Geräte-Manager.', code: 'Was steht im Gerätestatus?' },
    'sc-langsam': { when: 'Seit wann ist der Laptop so langsam?', what: 'Welche Programme haben Sie geöffnet?', taskmgr: 'Bitte öffnen Sie den Task-Manager.', ram: 'Wie viel Arbeitsspeicher hat der Laptop?' },
    'sc-kein-internet': { since: 'Seit wann haben Sie kein Internet?', others: 'Haben Ihre Kollegen auch keine Verbindung?', ipconfig: 'Geben Sie bitte ipconfig ein.', link: 'Leuchtet an der Dockingstation eine Lampe?' },
    'sc-intranet-dns': { error: 'Welche Fehlermeldung sehen Sie?', ping: 'Bitte führen Sie ping intranet.firma.local aus.', dns: 'Welcher DNS-Server ist eingetragen?' },
    'sc-vpn-hotel': { wifi: 'Sind Sie mit dem WLAN verbunden?', browser: 'Können Sie im Browser eine Webseite öffnen?', error: 'Welche Meldung zeigt das VPN?', portal: 'Bitte geben Sie Ihre Zimmernummer ein und bestätigen Sie.' },
    'sc-sharepoint-gruppe': { error: 'Welche Meldung erscheint genau?', others: 'Haben Ihre Kollegen Zugriff auf die Seite?', account: 'Wie lautet Ihre E-Mail-Adresse?', department: 'Was steht bei Ihrer Abteilung im Profil?' },
    'sc-mfa-handy': { oldphone: 'Haben Sie das alte Handy noch?', newapp: 'Haben Sie die Authenticator-App auf dem neuen Handy installiert?', identity: 'Ich muss zuerst Ihre Identität prüfen und rufe Sie zurück.' },
    'sc-lizenz': { error: 'Welche Meldung steht oben genau?', mail: 'Funktioniert Outlook bei Ihnen?', account: 'Mit welchem Konto sind Sie angemeldet?' },
    'sc-postfach-voll': { error: 'Welche Fehlermeldung sehen Sie?', size: 'Wie voll ist Ihr Postfach?', big: 'Verschicken Sie oft große Anhänge?' },
    'sc-onedrive-sync': { icon: 'Sehen Sie unten rechts das OneDrive-Symbol?', detail: 'Klicken Sie bitte auf die Wolke – was steht dort?', path: 'In welchem Ordner liegt der Vertrag?' },
    'sc-konto-gesperrt': { pwchange: 'Haben Sie Ihr Kennwort geändert?', devices: 'Haben Sie noch andere Geräte, zum Beispiel einen alten Laptop?', identity: 'Ich rufe Sie zur Identitätsprüfung zurück.', olddrive: 'Ist auf dem alten Laptop noch ein Laufwerk verbunden?' },
    'sc-gpo-laufwerk': { moved: 'Seit wann arbeiten Sie in Graz?', others: 'Haben Ihre Kolleginnen das Laufwerk G:?', gpresult: 'Geben Sie bitte gpresult /r /scope:user ein.' },
    'sc-dhcp-voll': { others: 'Funktioniert das Netzwerk bei den anderen Kollegen?', ip: 'Welche IP-Adresse zeigt ipconfig?', how: 'Sind die Laptops per Kabel verbunden?', guests: 'Hatten Sie in letzter Zeit viele Gäste im WLAN?' },
    'sc-pc-startet-nicht': { led: 'Leuchtet irgendeine Lampe am Laptop?', dock: 'Steht der Laptop in der Dockingstation?', charger: 'Stecken Sie bitte das eigene Ladegerät direkt am Laptop an.', socket: 'Steckt der Stecker der Dockingstation in der Steckdose?' },
    'sc-fernwartung-betrug': { now: 'Ist die Verbindung jetzt noch aktiv?', installed: 'Haben Sie ein Programm installiert?', banking: 'Haben Sie irgendwo Ihr Kennwort eingegeben?', disconnect: 'Bitte ziehen Sie sofort das Netzwerkkabel und schalten Sie das WLAN aus.' },
    'sc-bitlocker': { identity: 'Ich rufe Sie zur Identitätsprüfung zurück.', keyid: 'Welche Schlüssel-ID steht auf dem Bildschirm?', device: 'Welcher Laptop ist es, was steht auf dem Aufkleber?' },
    'sc-sso-50105': { error: 'Welche Fehlermeldung kommt genau?', others: 'Sind Ihre Kollegen auch betroffen?', since: 'Seit wann versuchen Sie es?' },
  };

  it('deterministic customer reveals every required fact for natural questions (in order)', () => {
    for (const s of cat.scenarios) {
      const qs = SAMPLE[s.id];
      expect(qs, s.id).toBeTruthy();
      const revealed = new Set<string>();
      let turn = 0;
      for (const [fact, q] of Object.entries(qs)) {
        const r = customerReply(s, q, revealed, turn++);
        r.factIds.forEach((id) => revealed.add(id));
        expect(revealed.has(fact), `${s.id}: "${q}" → ${fact} (got ${r.factIds.join(',') || r.reply})`).toBe(true);
      }
      for (const req of s.required) expect(revealed.has(req), `${s.id}:${req}`).toBe(true);
    }
  });

  it('identity check does not leak the BitLocker key id', () => {
    const s = cat.scenarios.find((x) => x.id === 'sc-bitlocker')!;
    expect(customerReply(s, 'Ich rufe Sie zur Identitätsprüfung zurück.', new Set(), 0).factIds).toEqual(['identity']);
  });

  it('gated facts wait for their prerequisite', () => {
    const s = cat.scenarios.find((x) => x.id === 'sc-headset')!;
    const r = customerReply(s, 'Was steht im Gerätestatus?', new Set(), 0);
    expect(r.factIds).not.toContain('code');
    expect(fold('Gerätestatus')).toBe('geraetestatus');
  });
});

// The content must never be bundled into the client: only api/ and tests may import it.
function walk(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(f)) out.push(p);
  }
  return out;
}

describe('academy content is server-only', () => {
  it('no client source imports src/academy/content', () => {
    const bad = walk('src')
      .filter((f) => !f.startsWith(join('src', 'academy', 'content')) && !f.startsWith(join('src', 'test')) && !/\.test\.tsx?$/.test(f))
      .filter((f) => /(from|import)\s*\(?\s*['"][^'"]*academy\/content/.test(readFileSync(f, 'utf8')));
    expect(bad).toEqual([]);
  });

  it('api/academy.ts checks membership before returning anything', () => {
    const src = readFileSync('api/academy.ts', 'utf8');
    expect(src.indexOf('verifyMember(req)')).toBeGreaterThan(0);
    expect(src.indexOf('verifyMember(req)')).toBeLessThan(src.indexOf("action === 'catalog'"));
    expect(src).not.toMatch(/service_role|SERVICE_ROLE/);
  });

  it('migration enables RLS and grants no write access to membership', () => {
    const sql = readFileSync('supabase/migrations/0003_academy.sql', 'utf8');
    expect(sql).toMatch(/alter table public\.academy_members enable row level security/);
    expect(sql).toMatch(/alter table public\.academy_progress enable row level security/);
    expect(sql).toMatch(/grant select on public\.academy_members to authenticated;/);
    expect(sql).not.toMatch(/grant [^;]*(insert|update|delete)[^;]*academy_members/i);
    expect(sql).not.toMatch(/to anon/);
  });
});
