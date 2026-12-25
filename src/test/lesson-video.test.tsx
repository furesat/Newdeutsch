import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LessonPage from '@/pages/LessonPage';
import { useStore } from '@/store/useStore';
import videos from '@/content/videos.json';
import { getLesson } from '@/content/course';
import { STAFF_VIDEOS, VIDEO_OF, VIDEO_TOPICS } from '@/content/videoTopics';
import { GRAMMAR_BANK } from '@/content/grammarBank';
import { clock, lessonVideo, topicVideo, videoLang } from '@/lib/lessonVideo';
import { LessonVideo } from '@/features/lesson/LessonVideo';

const FOLDER = 'public/videos/lessons';
const LIST = { 'm01-l1': { title: 'Selamlaşma', seconds: 95, version: 'ab12', chapters: [{ at: 13, title: 'Kelimeler' }, { at: 65, title: 'Kural' }] } };

describe('ders videoları', () => {
  it('listedeki her videonun dersi, filmi, altyazısı ve kapağı var; fazlası yok', () => {
    const ids = Object.keys(videos.lessons);
    for (const id of ids) {
      expect(getLesson(id), id).toBeTruthy();
      expect(statSync(`${FOLDER}/${id}.mp4`).size, id).toBeLessThan(25 * 1024 * 1024);
      expect(readFileSync(`${FOLDER}/${id}.vtt`, 'utf8').startsWith('WEBVTT'), id).toBe(true);
      expect(existsSync(`${FOLDER}/${id}.webp`), id).toBe(true);
    }
    const files = existsSync(FOLDER) ? readdirSync(FOLDER).filter((f) => !f.startsWith('.')) : [];
    expect(files.sort()).toEqual(ids.flatMap((id) => ['mp4', 'vtt', 'webp'].map((end) => `${id}.${end}`)).sort());
  });

  it('dosya linkleri kurulu uygulamada ana sayfaya düşmez, sayfa linkleri uygulamayı açar', () => {
    const list = /navigateFallbackDenylist: \[(.+)\],/.exec(readFileSync('vite.config.ts', 'utf8'))![1];
    const deny = [...list.matchAll(/\/(\^.+?)\/(i?)(?=,|$)/g)].map((m) => new RegExp(m[1], m[2]));
    expect(deny).toHaveLength(2);
    const file = (path: string) => deny.some((r) => r.test(path));
    for (const path of ['/videos/lessons/m03-l1.mp4', '/videos/lessons/m03-l1.mp4?v=ab12', '/sitemap.xml', '/private/estate-wars/room/x']) expect(file(path), path).toBe(true);
    for (const path of ['/', '/lesson/m03-l1', '/app?code=a.b', '/grammar?topic=3.3', '/eder']) expect(file(path), path).toBe(false);
  });

  it('videosu olmayan ders için bir şey döndürmez', () => {
    expect(lessonVideo('m99-l9', LIST)).toBeUndefined();
    expect(lessonVideo('constructor', LIST)).toBeUndefined();
    expect(lessonVideo('en-m01-l1', { 'en-m01-l1': LIST['m01-l1'] })?.lang).toBe('en');
    expect(clock(95)).toBe('1:35');
    expect(clock(60)).toBe('1:00');
  });

  it('zor konular: her dersi var, aynı dildeki ders videoyu paylaşır, es ve de kendi videosunu ister', () => {
    for (const { tr, en, staff, bank } of VIDEO_TOPICS) {
      for (const id of [tr, en, staff, `en-${staff}`, `es-${staff}`, `de-${staff}`]) expect(getLesson(id), id).toBeTruthy();
      for (const id of bank) expect(GRAMMAR_BANK.some((g) => g.id === id), id).toBe(true);
    }
    expect(STAFF_VIDEOS.map((v) => v.id)).toEqual(VIDEO_TOPICS.flatMap(({ staff }) => [`es-${staff}`, `de-${staff}`]));
    for (const [lesson, owner] of Object.entries(VIDEO_OF)) expect(videoLang(lesson), lesson).toBe(videoLang(owner));
    const list = { 'm05-l1': LIST['m01-l1'], 'es-eder-m07-l1': LIST['m01-l1'] };
    expect(lessonVideo('eder-m07-l1', list)?.src).toBe('/videos/lessons/m05-l1.mp4?v=ab12');
    expect(lessonVideo('en-eder-m07-l1', list)).toBeUndefined();
    expect(lessonVideo('es-eder-m07-l1', list)?.lang).toBe('es');
    expect(lessonVideo('de-eder-m07-l1', list)).toBeUndefined();
    expect(topicVideo('3.7', list)?.lang).toBe('tr');
    expect(topicVideo('genitiv', list)).toBeUndefined();
  });

  it('adıyla ve altyazısıyla gösterir, kendiliğinden başlamaz, açılmazsa indirip oynatır, o da olmazsa söyler', async () => {
    const { container } = render(<LessonVideo video={lessonVideo('m01-l1', LIST)!} />);
    const film = screen.getByLabelText('Ders videosu: Selamlaşma') as HTMLVideoElement;
    expect(film.getAttribute('src')).toBe('/videos/lessons/m01-l1.mp4?v=ab12');
    expect(film.autoplay).toBe(false);
    expect(film.controls).toBe(true);
    expect(container.querySelector('track[kind="captions"]')?.getAttribute('src')).toBe('/videos/lessons/m01-l1.vtt?v=ab12');
    expect(screen.queryByRole('status')).toBeNull();
    let started = 0;
    film.play = () => { started += 1; return Promise.resolve(); };
    fireEvent.click(screen.getByRole('button', { name: 'Kural 1:05' }));
    expect([film.currentTime, started]).toEqual([65, 1]);
    // Oynatıcı dosyayı çekemezse videonun tamamı indirilir ve telefondan oynatılır.
    film.load = () => { started += 10; };
    const get = vi.fn(async () => new Response(new Blob(['x']), { status: 200, headers: { 'content-type': 'video/mp4' } }));
    vi.stubGlobal('fetch', get);
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => 'blob:film', revokeObjectURL: vi.fn() }));
    fireEvent.error(film);
    expect(screen.getByRole('status').textContent).toContain('indiriliyor');
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull());
    expect([film.getAttribute('src'), film.currentTime, started]).toEqual(['blob:film', 65, 12]);
    // O da olmazsa sebebi ekranda yazar.
    fireEvent.error(film);
    expect(screen.getByRole('status').textContent).toMatch(/açılamadı.*\(L/);
    get.mockResolvedValueOnce(new Response('<html>', { status: 403, headers: { 'content-type': 'text/html' } }));
    fireEvent.click(screen.getByRole('button', { name: 'Tekrar dene' }));
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('H403 text/html'));
    expect(get).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
  });

  it('kaldığı adımdan açılan derste ilk adımın videosu ekranda ölü kalmaz', async () => {
    const progress = useStore.getState().progress;
    useStore.setState({ hydrated: true, progress: { ...progress, lessonResume: {} } });
    render(
      <MemoryRouter initialEntries={['/lesson/m01-l1']}>
        <Routes><Route path="/lesson/:id" element={<LessonPage />} /></Routes>
      </MemoryRouter>,
    );
    expect(screen.getByLabelText(/^Ders videosu: /)).toBeTruthy();
    act(() => useStore.setState({ progress: { ...progress, lessonResume: { 'm01-l1': { step: 2 } } as never } }));
    expect(screen.getAllByText(/^3\/\d+$/).length).toBeGreaterThan(0);
    expect(document.querySelector('video')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Ders videosu/ }));
    expect(document.querySelectorAll('video')).toHaveLength(1);
    useStore.setState({ progress });
  });
});
