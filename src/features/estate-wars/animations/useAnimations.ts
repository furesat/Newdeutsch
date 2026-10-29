// Estate Wars — turns new log entries into a timeline (dice tumble, pawn steps, money floats, card reveal, sounds).
// Purely visual: the board always converges to the server snapshot once the queue is empty.
import { useCallback, useEffect, useRef, useState } from 'react';
import { BOARD_SIZE, card, type Card, type LogEntry, type PublicState } from '../engine';
import { play } from '../audio/sound';
import { getLang, useLang } from '../i18n';
import { logText } from '../i18n/messages';
import { bannerFor, type Banner } from './banners';
import { t } from '../i18n';

export interface Float {
  id: number;
  seat: number;
  amount: number;
}

export interface AnimState {
  positions: number[];
  hops: number[];
  jumping: boolean[];
  dice: [number, number] | null;
  rolling: boolean;
  spin: number;
  ticker: string;
  highlight: number | null;
  card: (Card & { seat?: number }) | null;
  floats: Float[];
  confetti: boolean;
  busy: boolean;
  /** Temporary cinematic focus: camera follows moving pawn, then returns to whole board. */
  cameraTile: number | null;
  cameraActive: boolean;
  landing: number | null;
  landingBeat: number;
  /** Ribbon headline for a key moment (doubles, rent, auction, start, jail, bankruptcy, win). */
  banner: Banner | null;
}

const STEP_MS = 250; // A little slower, so the landing remains a surprise.

export function useAnimations(view: PublicState | null, fresh: LogEntry[], reduced: boolean) {
  const [st, setSt] = useState<AnimState>(() => ({
    positions: view?.players.map((p) => p.position) ?? [],
    hops: view?.players.map(() => 0) ?? [],
    jumping: view?.players.map(() => false) ?? [],
    dice: view?.turn.dice ?? null,
    rolling: false,
    spin: 0,
    ticker: logText(getLang(), view?.log.at(-1) ?? { text: '' }, view?.settings.mapTheme),
    highlight: null,
    card: null,
    floats: [],
    confetti: view?.status === 'over',
    busy: false,
    cameraTile: null,
    cameraActive: false,
    landing: null,
    landingBeat: 0,
    banner: null,
  }));
  const queue = useRef<LogEntry[]>([]);
  // The entry behind the ticker, so a language switch re-reads it at once (not only on the next event).
  const tickerEntry = useRef<Pick<LogEntry, 'text' | 'msg'>>(view?.log.at(-1) ?? { text: '' });
  const lang = useLang();
  const shownLang = useRef(lang);
  const running = useRef(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const cardDone = useRef<(() => void) | null>(null);
  const floatId = useRef(0);
  const bannerId = useRef(0);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const patch = (p: Partial<AnimState> | ((s: AnimState) => Partial<AnimState>)) => setSt((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) }));
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reducedRef.current ? Math.min(ms, 60) : ms));

  const settle = useCallback(() => {
    const v = viewRef.current;
    if (!v) return;
    patch((s) => ({
      positions: v.players.map((p) => p.position),
      hops: v.players.map((_, i) => s.hops[i] ?? 0),
      jumping: v.players.map(() => false),
      dice: v.turn.dice ?? s.dice,
      rolling: false,
      busy: false,
      highlight: null,
      cameraTile: null,
      cameraActive: false,
      landing: null,
    }));
  }, []);

  const step = useCallback(async (e: LogEntry) => {
    const line = logText(getLang(), e, viewRef.current?.settings.mapTheme);
    tickerEntry.current = e;
    const b = bannerFor({ ...e, text: line }, viewRef.current);
    if (b) {
      // Non-blocking: the headline rides over the timeline and clears itself.
      const id = ++bannerId.current;
      patch({ banner: { ...b, id } });
      setTimeout(() => patch((s) => (s.banner?.id === id ? { banner: null } : {})), reducedRef.current ? 1400 : 1900);
    }
    switch (e.kind) {
      case 'dice':
        play('dice');
        patch((s) => ({ dice: e.dice ?? s.dice, rolling: true, spin: s.spin + 1, ticker: line }));
        await wait(950);
        patch({ rolling: false });
        return;
      case 'move':
      case 'jail': {
        if (e.seat === undefined || e.to === undefined || e.from === undefined) {
          patch({ ticker: line });
          await wait(300);
          return;
        }
        const seat = e.seat;
        const actor = viewRef.current?.players[seat]?.name ?? 'Piyon';
        patch({ ticker: t('anim.moving', { name: actor }), cameraActive: true, cameraTile: e.from, landing: null });
        if (e.path === 'jump' || e.kind === 'jail') {
          play('jail');
          patch((s) => ({ jumping: s.jumping.map((j, i) => (i === seat ? true : j)) }));
          await wait(30);
          patch((s) => ({ positions: s.positions.map((p, i) => (i === seat ? e.to! : p)) }));
          await wait(720);
          patch((s) => ({ jumping: s.jumping.map((j, i) => (i === seat ? false : j)) }));
          play('land');
          patch((s) => ({ ticker: line, highlight: e.to, cameraTile: e.to!, landing: e.to!, landingBeat: s.landingBeat + 1 }));
          await wait(680);
          patch({ landing: null, cameraActive: false, cameraTile: null });
          return;
        }
        const dir = e.path === 'back' ? -1 : 1;
        let pos = e.from;
        let guard = 0;
        while (pos !== e.to && guard++ < BOARD_SIZE) {
          pos = (pos + dir + BOARD_SIZE) % BOARD_SIZE;
          const p = pos;
          play('step');
          patch((s) => ({ positions: s.positions.map((x, i) => (i === seat ? p : x)), hops: s.hops.map((h, i) => (i === seat ? h + 1 : h)), cameraTile: p }));
          await wait(STEP_MS);
        }
        // Pawn has finished the last hop, not merely reached its server position.
        patch((s) => ({ highlight: e.to, cameraTile: e.to!, landing: e.to!, landingBeat: s.landingBeat + 1 }));
        await wait(170);
        play('land');
        patch({ ticker: line });
        await wait(600); // Let the arrival ring and message finish before pulling back.
        patch({ landing: null, cameraActive: false, cameraTile: null });
        return;
      }
      case 'money': {
        const id = ++floatId.current;
        const floats: Float[] = [];
        if (e.from !== undefined) floats.push({ id: id * 2, seat: e.from, amount: -(e.amount ?? 0) });
        if (e.to !== undefined) floats.push({ id: id * 2 + 1, seat: e.to, amount: e.amount ?? 0 });
        play(e.to !== undefined && e.from === undefined ? 'coinUp' : 'coinDown');
        patch((s) => ({ floats: [...s.floats, ...floats], ticker: line }));
        setTimeout(() => patch((s) => ({ floats: s.floats.filter((f) => !floats.includes(f)) })), 1700);
        await wait(380);
        return;
      }
      case 'card': {
        if (!e.card) return;
        play('card');
        const c = card(e.card);
        patch({ card: { ...c, seat: e.seat }, ticker: line });
        await new Promise<void>((resolve) => {
          const t = setTimeout(resolve, reducedRef.current ? 1800 : 3200);
          cardDone.current = () => {
            clearTimeout(t);
            resolve();
          };
        });
        cardDone.current = null;
        patch({ card: null });
        return;
      }
      case 'buy':
        play('buy');
        patch({ ticker: line, highlight: e.tile ?? null });
        await wait(500);
        return;
      case 'build':
        play('build');
        patch({ ticker: line, highlight: e.tile ?? null });
        await wait(400);
        return;
      case 'auction':
        play('bid');
        patch({ ticker: line });
        await wait(150);
        return;
      case 'turn':
        play('turn');
        patch({ ticker: line, highlight: null });
        await wait(250);
        return;
      case 'win':
        play('win');
        patch({ ticker: line, confetti: true });
        return;
      case 'bankrupt':
        play('coinDown');
        patch({ ticker: line });
        await wait(600);
        return;
      default:
        patch({ ticker: line });
        await wait(120);
    }
  }, []);

  useEffect(() => {
    if (shownLang.current === lang) return;
    shownLang.current = lang;
    patch({ ticker: logText(lang, tickerEntry.current, viewRef.current?.settings.mapTheme) });
  }, [lang]); // patch only wraps the stable setSt

  const run = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    patch({ busy: true });
    // A long backlog (reconnect after a while) is not replayed step by step.
    if (queue.current.length > 30) {
      const last = queue.current.at(-1);
      queue.current = [];
      tickerEntry.current = last ?? { text: '' };
      patch({ ticker: logText(getLang(), tickerEntry.current, viewRef.current?.settings.mapTheme) });
    }
    while (queue.current.length) {
      const e = queue.current.shift()!;
      await step(e);
    }
    running.current = false;
    settle();
  }, [step, settle]);

  useEffect(() => {
    if (!fresh.length) {
      if (!running.current) settle();
      return;
    }
    queue.current.push(...fresh);
    void run();
  }, [fresh, run, settle]);

  // Players joining in the lobby change the array length.
  useEffect(() => {
    if (view && st.positions.length !== view.players.length && !running.current) settle();
  }, [view, st.positions.length, settle]);

  const dismissCard = useCallback(() => cardDone.current?.(), []);
  return { anim: st, dismissCard };
}
