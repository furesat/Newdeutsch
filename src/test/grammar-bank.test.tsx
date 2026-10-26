import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { GRAMMAR, grammarById } from '@/content/grammar';
import { getModule } from '@/content/course';
import { GRAMMAR_BANK, GRAMMAR_LEVELS, findGrammarTopics } from '@/content/grammarBank';
import { setLang } from '@/i18n';
import { tr } from '@/i18n/tr';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

// Exercise the page and native radio controls without invoking microphones or TTS.
vi.mock('@/features/lesson/blocks', () => ({ GrammarBlockView: ({ block }: { block: { explanationMd: string } }) => <p>{block.explanationMd}</p> }));
import Grammar from '@/pages/Grammar';

function History() {
  const location = useLocation();
  const navigate = useNavigate();
  return <><output data-testid="location">{location.search}</output><button onClick={() => navigate(-1)}>History back</button></>;
}
function openPage(url = '/grammar') {
  return render(<MemoryRouter initialEntries={[url]}><Grammar /><History /></MemoryRouter>);
}

beforeEach(() => { setLang('tr'); });

describe('Grammar Bank content', () => {
  it('keeps existing course reference IDs and covers every level with authored lessons', () => {
    expect(new Set(GRAMMAR_BANK.map((g) => g.id)).size).toBe(GRAMMAR_BANK.length);
    for (const level of GRAMMAR_LEVELS) expect(GRAMMAR_BANK.filter((g) => g.level === level).length).toBeGreaterThan(5);
    for (const old of GRAMMAR) {
      expect(grammarById(old.id)).toBe(old.block);
      expect(GRAMMAR_BANK.find((g) => g.id === old.id)?.block).toBe(old.block);
    }
    for (const g of GRAMMAR_BANK) {
      expect(g.formula.length, g.id).toBeGreaterThan(15);
      expect(g.story.length, g.id).toBeGreaterThan(90);
      expect(g.steps.length, g.id).toBeGreaterThanOrEqual(3);
      expect(g.block.examples.length, g.id).toBeGreaterThan(0);
      expect(g.checks[0], g.id).toBe(g.check);
      for (const c of g.checks) {
        expect(c.options.filter((o) => o === c.answer), `${g.id} ${c.prompt}`).toHaveLength(1);
        expect(new Set(c.options).size, `${g.id} ${c.prompt}`).toBe(c.options.length);
        expect(c.explanation.length, `${g.id} ${c.prompt}`).toBeGreaterThan(20);
      }
      expect(new Set(g.checks.map((c) => c.prompt)).size, g.id).toBe(g.checks.length);
      for (const id of g.related) expect(GRAMMAR_BANK.some((x) => x.id === id && x.id !== g.id), `${g.id} → ${id}`).toBe(true);
      for (const id of g.modules) expect(getModule(id), `${g.id} → ${id}`).toBeTruthy();
      for (const ex of g.moreExamples) expect(ex.de && ex.tr, g.id).toBeTruthy();
      for (const table of g.block.tables ?? []) for (const row of table.rows) expect(row.length, g.id).toBe(table.headers.length);
    }
  });

  it.each(GRAMMAR_LEVELS)('%s topics have a practice set, more examples and related topics', (level) => {
    for (const g of GRAMMAR_BANK.filter((x) => x.level === level)) {
      expect(g.checks.length, g.id).toBeGreaterThanOrEqual(4);
      expect(g.moreExamples.length, g.id).toBeGreaterThanOrEqual(2);
      expect(g.related.length, g.id).toBeGreaterThan(0);
    }
  });

  it('searches headings in Turkish/German with case, accent and umlaut spelling tolerance', () => {
    expect(findGrammarTopics('SAHIS ZAMIRLERI').map((g) => g.id)).toContain('3.1');
    expect(findGrammarTopics('PRAETERITUM').map((g) => g.id)).toContain('praeteritum');
    expect(findGrammarTopics('geçmiş zaman').length).toBeGreaterThan(0);
    expect(findGrammarTopics('trotzdem').map((g) => g.id)).toContain('deshalb-trotzdem');
    expect(findGrammarTopics('worauf').map((g) => g.id)).toContain('pronominaladverbien');
    expect(findGrammarTopics('lassen').map((g) => g.id)).toContain('lassen');
    expect(findGrammarTopics('doch').map((g) => g.id)).toContain('modalpartikeln');
    expect(findGrammarTopics('TeKaMoLo').map((g) => g.id)).toContain('mittelfeld-tekamolo');
    expect(findGrammarTopics('res eps iyon da asla bulunmaz')).toHaveLength(0);
    const proseOnly = 'Zihninde gerçek dünyadan küçük bir yan yol';
    expect(findGrammarTopics(proseOnly)).toHaveLength(0);
  });

  it('combines category, level and multiword heading search', () => {
    const found = findGrammarTopics('Konjunktiv', 'B2', 'verbs');
    expect(found.length).toBeGreaterThan(1);
    expect(found.every((g) => g.level === 'B2' && g.category === 'verbs')).toBe(true);
    expect(findGrammarTopics('Konjunktiv', 'A1', 'nouns')).toHaveLength(0);
  });

  it('provides every new UI key in all three languages', () => {
    for (const key of Object.keys(tr).filter((key) => key.startsWith('gram.'))) {
      expect(de[key as keyof typeof de], key).toBeTruthy();
      expect(en[key as keyof typeof en], key).toBeTruthy();
    }
  });
});

describe('Grammar Bank page', () => {
  it('starts with all levels together and searches/clears without losing the language parameter', () => {
    openPage('/grammar?lang=tr');
    expect(screen.getByRole('heading', { level: 1, name: 'Gramer Bankası' })).toBeInTheDocument();
    for (const level of GRAMMAR_LEVELS) expect(screen.getByRole('button', { name: level })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Konu başlıklarında ara'), { target: { value: 'xyz-nonexistent' } });
    expect(screen.getByText('Konu bulunamadı')).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Filtreleri temizle' })[0]);
    expect(screen.getByTestId('location')).toHaveTextContent('lang=tr');
    expect(screen.getByLabelText('Konu başlıklarında ara')).toHaveValue('');
    expect(screen.getByRole('button', { name: /Şahıs Zamirleri/ })).toBeInTheDocument();
  });

  it('opens a linked topic, switches both explanation views, and retains view on refresh URLs', () => {
    openPage('/grammar?topic=konjunktiv-zwei&view=formula');
    const region = screen.getByRole('region', { name: /Konjunktiv II · Kibar/ });
    expect(within(region).getByRole('heading', { name: 'Formülle ve adımlarla' })).toBeInTheDocument();
    expect(within(region).queryByRole('heading', { name: 'Sözel anlatımla' })).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Anlatım tercihi'), { target: { value: 'story' } });
    expect(within(region).getByRole('heading', { name: 'Sözel anlatımla' })).toBeInTheDocument();
    expect(within(region).queryByRole('heading', { name: 'Formülle ve adımlarla' })).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('view=story');
  });

  it('explains wrong and right answers, allows retry and resets practice for another topic', () => {
    openPage('/grammar?topic=3.1');
    const check = screen.getByRole('button', { name: 'Cevabı kontrol et' });
    expect(check).toBeDisabled();
    fireEvent.click(screen.getByRole('radio', { name: 'du' }));
    fireEvent.click(check);
    expect(screen.getByText('Henüz olmadı. Açıklamaya bakalım.')).toBeInTheDocument();
    expect(screen.getByText(/Frau Berger biçimindeki/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Yeniden dene' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Sie' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cevabı kontrol et' }));
    expect(screen.getByText('Doğru. Mantığını da kontrol et.')).toBeInTheDocument();
    fireEvent.click(document.getElementById('toggle-3.2')!);
    expect(screen.getByRole('button', { name: 'Cevabı kontrol et' })).toBeDisabled();
  });

  it('walks through the whole practice set, scores it and links related topics and course modules', () => {
    openPage('/grammar?topic=3.3');
    const topic = GRAMMAR_BANK.find((g) => g.id === '3.3')!;
    expect(screen.getByText(`Soru 1/${topic.checks.length}`)).toBeInTheDocument();
    topic.checks.forEach((c, i) => {
      fireEvent.click(screen.getByRole('radio', { name: i === 0 ? c.options.find((o) => o !== c.answer)! : c.answer }));
      fireEvent.click(screen.getByRole('button', { name: 'Cevabı kontrol et' }));
      fireEvent.click(screen.getByRole('button', { name: i + 1 < topic.checks.length ? 'Sonraki soru' : 'Sonucu gör' }));
    });
    expect(screen.getByText(`${topic.checks.length - 1}/${topic.checks.length} doğru`)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Baştan başla' }));
    expect(screen.getByText(`Soru 1/${topic.checks.length}`)).toBeInTheDocument();
    expect(screen.getByText(topic.moreExamples[0].de)).toBeInTheDocument();
    const course = screen.getByRole('heading', { name: 'Kursta bu konu' }).parentElement!;
    expect(within(course).getAllByRole('link')[0]).toHaveAttribute('href', `/module/${topic.modules[0]}`);
    const related = screen.getByRole('heading', { name: 'İlgili konular' }).parentElement!;
    fireEvent.click(within(related).getAllByRole('button')[0]);
    expect(screen.getByTestId('location')).toHaveTextContent(`topic=${topic.related[0]}`);
  });

  it('opens a related topic outside the active level filter', () => {
    openPage('/grammar?topic=3.11&level=A1');
    const related = screen.getByRole('heading', { name: 'İlgili konular' }).parentElement!;
    fireEvent.click(within(related).getByRole('button', { name: /Konjunktiv II/ }));
    expect(screen.getByTestId('location')).not.toHaveTextContent('level=');
    expect(screen.getByRole('region', { name: /Konjunktiv II · Kibar/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'History back' }));
    expect(screen.getByTestId('location')).toHaveTextContent('level=A1');
  });

  it('does not always show the answer first', () => {
    const firsts = new Set<boolean>();
    for (let i = 0; i < 12; i++) {
      const { unmount } = openPage('/grammar?topic=3.2');
      const radios = screen.getAllByRole('radio');
      firsts.add((radios[0] as HTMLInputElement).value === GRAMMAR_BANK.find((g) => g.id === '3.2')!.check.answer);
      unmount();
    }
    expect(firsts.has(false)).toBe(true);
  });

  it('supports browser Back between topics and clears an open topic when filtering', () => {
    openPage();
    fireEvent.click(screen.getByRole('button', { name: /Şahıs Zamirleri/ }));
    fireEvent.click(document.getElementById('toggle-3.2')!);
    fireEvent.click(screen.getByRole('button', { name: 'History back' }));
    expect(screen.getByRole('region', { name: /Şahıs Zamirleri/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'C1' }));
    expect(screen.queryByRole('region', { name: /Şahıs Zamirleri/ })).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).not.toHaveTextContent('topic=');
    expect(screen.queryByRole('button', { name: /Şahıs Zamirleri/ })).not.toBeInTheDocument();
  });

  it('handles invalid link/filter values and renders English UI with Turkish lesson text labelled', () => {
    setLang('en');
    openPage('/grammar?topic=not-a-topic&level=Z9&category=nope');
    expect(screen.getByRole('heading', { level: 1, name: 'Grammar Bank' })).toBeInTheDocument();
    expect(screen.getByText(/This topic link was not found/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All levels' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /Şahıs Zamirleri/ }));
    expect(screen.getByText(GRAMMAR_BANK[0].story)).toHaveAttribute('lang', 'tr');
  });
});
