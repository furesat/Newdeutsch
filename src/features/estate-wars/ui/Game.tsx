// Estate Wars — in-game screen: players bar, board, context actions, sheets and overlays.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, History, Home as HomeIcon, Settings2, SmilePlus, Volume2, VolumeX, Lock, WifiOff, Trophy, Bot } from 'lucide-react';
import { fromPublicView, netWorth, themeText, type LogEntry, type MapTheme } from '../engine';
import { useAnimations } from '../animations/useAnimations';
import { RibbonBanner } from './Banner';
import { DeviceLink } from './DeviceLink';
import { play, setSoundOn, soundOn, setSoundVolume, soundVolume, unlockAudio } from '../audio/sound';
import type { RoomApi } from '../realtime/useRoom';
import { ActionPanel } from './ActionPanel';
import { Board } from './Board';
import { BoardZoom } from './BoardZoom';
import { center, duration, money } from './format';
import { PawnIcon } from './icons';
import { PortfolioSheet, PropertySheet, type GameCtx } from './Manage';
import { Sheet } from './Sheet';
import { TradeSheet } from './Trade';
import { useReducedMotion } from './motion';
import { BOT_LABELS } from '../engine/bot/types';

const REACTIONS = ['😂', '😡', '😎', '💸', '❤️', '👀'];
const PHRASES = ['Kiramı öde bakalım! 😂', 'Şu arsaya göz koydum! 👀', 'Bir takas yapalım mı? 🤝', 'Heyecan dorukta! 😎', 'Bugün şanslı günün! 🍀', 'Sıra sende, zarları kap! 🎲'];

type SheetKind = null | 'portfolio' | 'trade' | 'log' | 'settings' | 'react' | { tile: number };

/** On narrow portrait screens the board fills the available WIDTH, even if it needs vertical scrolling. */
function useMediaQuery(query: string): boolean {
  const [portrait, setPortrait] = useState(() => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia(query);
    const update = () => setPortrait(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, [query]);
  return portrait;
}

function useBoardSize(ref: React.RefObject<HTMLDivElement>, zoom: number, widthFirst: boolean) {
  const [baseSize, setBaseSize] = useState(340);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = Math.max(160, el.clientWidth - 12);
      const h = Math.max(160, el.clientHeight - 12);
      const base = widthFirst ? w : Math.min(w, h);
      setBaseSize(Math.floor(base));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, widthFirst]);
  return Math.floor(baseSize * zoom);
}

export function Game({ room, onHome, onResign }: { room: RoomApi; onHome: () => void; onResign: () => void }) {
  const snap = room.snap!;
  const view = snap.view;
  const me = snap.seat;
  const eng = useMemo(() => fromPublicView(view), [view]);
  const g: GameCtx = { view, eng, me, busy: room.busy, send: room.send, clockOffset: room.clockOffset };
  const { reduced: manualReduced, setReduced } = useReducedMotion();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)') || manualReduced;
  const { anim, dismissCard } = useAnimations(view, room.fresh, reduced);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [zoom, setZoom] = useState(() => {
    try { const z = Number(localStorage.getItem('estate-wars:board-zoom')); return z >= 1 && z <= 2 ? z : 1; } catch { return 1; }
  });
  const [zoomOpen, setZoomOpen] = useState(false);
  // Capture before React changes the board dimensions; the browser may clamp scroll on shrink.
  const visibleCenter = useRef({ x: .5, y: .5 });
  const rememberCenter = (el: HTMLDivElement) => {
    const extent = el.querySelector('.ew-board-wrap')?.getBoundingClientRect().width;
    if (extent) visibleCenter.current = { x: (el.scrollLeft + el.clientWidth / 2) / extent, y: (el.scrollTop + el.clientHeight / 2) / extent };
  };
  const changeZoom = (z: number) => {
    if (boardBox.current && zoom > 1) rememberCenter(boardBox.current);
    else visibleCenter.current = { x: .5, y: .5 };
    setZoom(z);
    try { localStorage.setItem('estate-wars:board-zoom', String(z)); } catch { /* private browsing */ }
  };
  const [sound, setSound] = useState(soundOn);
  const [volume, setVolume] = useState(soundVolume);
  const boardBox = useRef<HTMLDivElement>(null);
  // In portrait, briefly follow the rolling pawn at 128%, then return to full board.
  // The player's manual slider zoom is respected instead of being overridden.
  const portrait = useMediaQuery('(max-width: 767px) and (orientation: portrait)');
  const followCamera = anim.cameraActive && !reduced && portrait && !zoomOpen;
  const displayZoom = followCamera && zoom === 1 ? 1.28 : zoom;
  const size = useBoardSize(boardBox, displayZoom, portrait);
  const boardScrollable = displayZoom > 1 || portrait;
  const close = useCallback(() => setSheet(null), []);
  const previousBoard = useRef({ size, zoom: displayZoom });
  useLayoutEffect(() => {
    const el = boardBox.current;
    if (!el) return;
    const previous = previousBoard.current;
    previousBoard.current = { size, zoom: displayZoom };
    if (displayZoom <= 1) { el.scrollLeft = 0; el.scrollTop = 0; return; }
    const x = previous.zoom <= 1 ? .5 : visibleCenter.current.x;
    const y = previous.zoom <= 1 ? .5 : visibleCenter.current.y;
    el.scrollLeft = Math.max(0, x * (size + 12) - el.clientWidth / 2);
    el.scrollTop = Math.max(0, y * (size + 12) - el.clientHeight / 2);
  }, [displayZoom, size]);
  useLayoutEffect(() => {
    const el = boardBox.current;
    if (!el || !followCamera || anim.cameraTile === null) return;
    const p = center(anim.cameraTile, size);
    const left = Math.max(0, Math.round(p.x * size + 6 - el.clientWidth / 2));
    const top = Math.max(0, Math.round(p.y * size + 6 - el.clientHeight / 2));
    if (typeof el.scrollTo === 'function') el.scrollTo({ left, top, behavior: 'smooth' });
  }, [size, anim.cameraTile, followCamera]);
  const [resultOpen, setResultOpen] = useState(true);

  // Errors become a short toast.
  useEffect(() => {
    if (!room.error) return;
    play('error');
    const t = setTimeout(room.clearError, 4200);
    return () => clearTimeout(t);
  }, [room.error, room.clearError]);

  // Incoming trade → gentle sound.
  const tradeKey = view.trade ? `${view.trade.id}:${view.trade.rev}` : '';
  useEffect(() => {
    if (view.trade && view.trade.to === me) play('pop');
  }, [tradeKey, view.trade, me]);


  const incoming = view.trade && view.trade.to === me;
  const over = view.status === 'over';
  // When the opponent is playing, their highlighted name replaces the giant waiting panel.
  // Keep the action panel for shared auction decisions and personal mortgage decisions.
  const passiveTurn = !over && view.turn.seat !== me &&
    view.phase.kind !== 'auction' &&
    !view.mortgageChoices.some((choice) => choice.seat === me);

  return (
    <div className="ew-safe ew-game" onPointerDown={unlockAudio}>
      {/* players + board */}
      <div className="ew-game-main">
        <header className="ew-player-grid" data-count={view.players.length}>
          {view.players.map((p) => {
            const turn = view.turn.seat === p.seat && view.status === 'playing';
            const presence = snap.presence.find(x => x.seat === p.seat);
            const offline = p.kind !== 'bot' && p.seat !== me && (!presence?.lastSeen || snap.serverTime - presence.lastSeen > 45_000);
            const fl = anim.floats.filter((f) => f.seat === p.seat);
            return (
              <div key={p.seat} className="ew-player-card ew-rail relative flex min-w-0 flex-1 items-center" style={{ '--ew-seat': p.color } as React.CSSProperties} data-turn={turn} data-bankrupt={p.bankrupt || undefined} aria-current={turn ? 'true' : undefined} aria-label={`${p.name}, ${turn ? 'şu an oynuyor' : 'sırasını bekliyor'}`}>
                <span className="ew-rail-chip" aria-hidden="true">
                  <PawnIcon pawn={p.pawn} size={20} />
                </span>
                <div className="ew-rail-body min-w-0 flex-1">
                  <p className="ew-rail-tag flex items-center gap-1 truncate">
                    {p.kind === 'bot' && <Bot size={12} aria-label="Bilgisayar" className="shrink-0" />}<span className="truncate">{p.name}</span>
                    {p.seat === me && <span className="shrink-0 text-[10px] font-extrabold opacity-75">(sen)</span>}
                    {p.inJail && <Lock size={12} aria-label="hapiste" className="shrink-0" />}
                    {offline && !over && <WifiOff size={12} aria-label="bağlantı yok" className="shrink-0" />}
                  </p>
                  <p className="ew-rail-cash ew-num" aria-label={`${p.name} nakit ${money(p.cash)}`}>
                    {money(p.cash)}
                    {p.kind === 'bot' && <small className="ew-bot-level">{BOT_LABELS[p.difficulty ?? 'medium']}</small>}
                    {p.bankrupt && <small className="ew-bot-level">İflas etti</small>}
                  </p>
                </div>
                {turn && <span className="ew-turn-indicator" aria-hidden="true">🎲 SIRA</span>}
                {fl.map((f) => (
                  <span key={f.id} className="ew-float ew-num" style={{ left: '50%', top: 4, color: f.amount >= 0 ? 'var(--ew-good)' : 'var(--ew-bad)' }}>
                    {f.amount >= 0 ? '+' : '−'}
                    {money(Math.abs(f.amount))}
                  </span>
                ))}
              </div>
            );
          })}
        </header>
        <div className="flex items-center justify-between gap-2 px-1 text-xs font-bold text-[var(--ew-muted)]">
          <span className="flex items-center gap-1.5">
            {room.conn === 'live' ? <span className="ew-pulse-dot" aria-hidden /> : room.conn === 'offline' ? <WifiOff size={12} aria-hidden /> : <span className="h-2 w-2 rounded-full bg-[var(--ew-gold)]" aria-hidden />}
            {room.conn === 'live' ? 'Canlı' : room.conn === 'offline' ? 'Bağlantı yok — yeniden deneniyor' : 'Senkron'} · Tur {view.turn.number}{followCamera ? ' · 🎥 Takip' : view.players[view.turn.seat]?.kind === 'bot' && !anim.busy ? ' · 🤖 Düşünüyor' : ''}
          </span>
          <BoardZoom value={zoom} onChange={changeZoom} open={zoomOpen} onOpenChange={setZoomOpen} />
        </div>
        <div ref={boardBox} onScroll={e => rememberCenter(e.currentTarget)} className={`ew-board-box relative min-h-0 flex-1 ${boardScrollable ? 'ew-scroll overflow-auto' : 'grid place-items-center'}`} data-camera={followCamera ? 'follow' : 'normal'} style={{ touchAction: boardScrollable ? 'pan-x pan-y' : 'manipulation' }}>
          <div style={displayZoom > 1 ? { width: size + 12, height: size + 12 } : undefined}>
            <Board
              view={view}
              size={size}
              positions={anim.positions}
              hops={anim.hops}
              jumping={anim.jumping}
              highlight={anim.highlight}
              landing={anim.landing}
              landingBeat={anim.landingBeat}
              dice={anim.dice}
              rolling={anim.rolling}
              spin={anim.spin}
              ticker={anim.ticker}
              onTile={(i) => setSheet({ tile: i })}
            />
          </div>
        </div>
      </div>

      {/* actions */}
      <div className="ew-game-side">
        {incoming && (
          <button type="button" className="ew-btn w-full animate-pulse" onClick={() => setSheet('trade')}>
            <ArrowLeftRight size={18} /> {view.players[view.trade!.from].name} takas teklif etti — incele
          </button>
        )}
        {!passiveTurn && <div className="ew-panel p-3">
          {over ? (
            <div className="flex flex-col items-center gap-2 py-1">
              <Trophy className="text-[var(--ew-gold)]" aria-hidden />
              <p className="ew-display text-lg font-bold">{view.winner !== null ? `${view.players[view.winner].name} kazandı!` : 'Oyun bitti'}</p>
            </div>
          ) : (
            <ActionPanel g={g} onPortfolio={() => setSheet('portfolio')} animating={anim.busy} onDeed={(i) => setSheet({ tile: i })} />
          )}
        </div>}
        <nav className="grid grid-cols-5 gap-1.5" aria-label="Oyun menüsü">
          <NavBtn label="Mülklerim" onClick={() => setSheet('portfolio')} icon={<HomeIcon size={20} />} />
          <NavBtn label="Ticaret" onClick={() => setSheet('trade')} icon={<ArrowLeftRight size={20} />} badge={!!incoming} disabled={over} />
          <NavBtn label="Tepki" onClick={() => setSheet('react')} icon={<SmilePlus size={20} />} />
          <NavBtn label="Geçmiş" onClick={() => setSheet('log')} icon={<History size={20} />} />
          <NavBtn label="Ayarlar" onClick={() => setSheet('settings')} icon={<Settings2 size={20} />} />
        </nav>
      </div>

      {/* sheets */}
      {sheet === 'portfolio' && <PortfolioSheet g={g} onClose={close} onOpen={(i) => setSheet({ tile: i })} />}
      {sheet === 'trade' && <TradeSheet g={g} onClose={close} />}
      {sheet === 'log' && <LogSheet log={view.log} theme={view.settings.mapTheme} onClose={close} />}
      {sheet === 'react' && (
        <Sheet title="Tepki gönder" onClose={close}>
          <div className="grid grid-cols-6 gap-2">
            {REACTIONS.map((r) => (
              <button key={r} type="button" className="ew-ghost !min-h-[56px] text-3xl" aria-label={`Tepki ${r}`} onClick={() => { void room.react(r); close(); }}>
                {r}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {PHRASES.map((r) => (
              <button key={r} type="button" className="ew-ghost justify-start text-left" onClick={() => { void room.react(r); close(); }}>
                “{r}”
              </button>
            ))}
          </div>
        </Sheet>
      )}
      {sheet === 'settings' && (
        <Sheet title="Ayarlar" onClose={close}>
          <div className="flex flex-col gap-2">
            <button type="button" className="ew-ghost justify-between" aria-pressed={sound} onClick={() => {
              const next = !sound;
              setSoundOn(next);
              setSound(next);
              if (next) { unlockAudio(); play('pop'); }
            }}>
              <span className="flex items-center gap-2">{sound ? <Volume2 size={18} /> : <VolumeX size={18} />} Ses efektleri</span>
              <span>{sound ? 'Açık' : 'Kapalı'}</span>
            </button>
            <div className="ew-panel flex flex-col gap-2 rounded-xl p-3">
              <label htmlFor="ew-sfx-volume" className="flex items-center justify-between text-sm font-bold">
                <span>Efekt ses seviyesi</span>
                <span className="ew-num">{volume}%</span>
              </label>
              <input
                id="ew-sfx-volume"
                type="range"
                min={0}
                max={100}
                step={5}
                value={volume}
                disabled={!sound}
                aria-label="Efekt ses seviyesi"
                style={{ width: '100%', accentColor: 'var(--ew-gold)' }}
                onChange={(e) => {
                  const next = Number(e.currentTarget.value);
                  setVolume(next);
                  setSoundVolume(next);
                }}
                onPointerUp={() => { unlockAudio(); play('pop'); }}
                onKeyUp={() => { unlockAudio(); play('pop'); }}
              />
              <button
                type="button"
                className="ew-ghost justify-center"
                disabled={!sound || volume === 0}
                onClick={() => { unlockAudio(); play('buy'); }}
              >
                <Volume2 size={16} /> Efekti dinle
              </button>
            </div>
            <button
              type="button"
              className="ew-ghost justify-between"
              aria-pressed={reduced}
              onClick={() => setReduced(!reduced)}
            >
              <span>Hareketleri azalt</span>
              <span>{reduced ? 'Açık' : 'Kapalı'}</span>
            </button>
            <p className="mt-2 text-sm text-[var(--ew-muted)]">
              Oyun sunucuda saklanır: sayfayı kapatsan ya da bağlantın kopsa bile aynı cihazdan kaldığın yerden devam edersin; başka bir cihaza geçmek için aşağıdaki bağlantıyı kullan. Kurallar: klasik mod (ücretsiz parkta para yok, satın alınmayan arsa açık artırmaya çıkar, oyuncular arası borç yok).
            </p>
            {!over && <DeviceLink roomId={snap.roomId} />}
            <button type="button" className="ew-btn ew-btn-dark mt-2" onClick={onHome}>
              Ana menüye dön
            </button>
            {!over && (
              <button
                type="button"
                className="ew-btn ew-btn-red"
                onClick={() => {
                  if (window.confirm('Pes edersen oyunu rakibin kazanır. Emin misin?')) {
                    onResign();
                    close();
                  }
                }}
              >
                Pes et
              </button>
            )}
          </div>
        </Sheet>
      )}
      {typeof sheet === 'object' && sheet !== null && <PropertySheet g={g} index={sheet.tile} onClose={close} />}

      {/* overlays */}
      {anim.banner && <RibbonBanner key={anim.banner.id} banner={anim.banner} />}
      {anim.card && (
        <div className="ew-card-reveal" onClick={dismissCard} role="dialog" aria-label="Çekilen kart">
          <span className="ew-card-rays" aria-hidden="true" />
          <div className="ew-card text-center" data-deck={anim.card.deck}>
            <p className="ew-card-band ew-lilita">
              {anim.card.deck === 'chance' ? 'Şans' : 'Topluluk'}
              {anim.card.seat !== undefined ? <span className="ew-card-who"> · {view.players[anim.card.seat]?.name}</span> : null}
            </p>
            <h3 className="ew-lilita mt-3 text-[28px] leading-tight">{anim.card.title}</h3>
            <p className="mt-2 text-[16px] leading-relaxed">{themeText(anim.card.text, view.settings.mapTheme)}</p>
            {anim.card.effect.type === 'money' && (
              <p className="ew-card-stamp ew-lilita ew-num" data-sign={anim.card.effect.amount >= 0 ? 'plus' : 'minus'}>
                {anim.card.effect.amount >= 0 ? '+' : '−'}
                {money(Math.abs(anim.card.effect.amount))}
              </p>
            )}
            <p className="mt-4 text-xs font-bold opacity-60">Kapatmak için dokun</p>
          </div>
        </div>
      )}
      {room.reactions.map((r, i) => (
        <div key={r.id} className="ew-reaction" style={{ left: r.seat === me ? '30%' : '70%', top: `${42 + (i % 3) * 6}%` }} aria-live="polite">
          <div className={`ew-panel px-3 py-2 text-center ${r.r.length <= 2 ? 'text-5xl' : 'text-[15px] font-extrabold'}`}>
            {r.r.length > 2 && <span className="mr-1 text-xs opacity-70">{view.players[r.seat]?.name}:</span>}
            {r.r}
          </div>
        </div>
      ))}
      {room.error && (
        <div className="ew-toast" role="alert" onClick={room.clearError}>
          {room.error}
        </div>
      )}
      {over && anim.confetti && <Confetti />}
      {over && !sheet && resultOpen && <GameOver view={view} me={me} eng={eng} onLog={() => { setResultOpen(false); setSheet('log'); }} onHome={onHome} onClose={() => setResultOpen(false)} />}
    </div>
  );
}

function NavBtn({ label, icon, onClick, badge, disabled }: { label: string; icon: React.ReactNode; onClick: () => void; badge?: boolean; disabled?: boolean }) {
  return (
    <button type="button" className="ew-ghost relative flex-col !gap-0.5 !px-1 py-1.5 text-[11px]" onClick={onClick} disabled={disabled}>
      {icon}
      <span>{label}</span>
      {badge && <span className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--ew-bad)]" aria-label="yeni" />}
    </button>
  );
}

function LogSheet({ log, onClose, theme }: { log: LogEntry[]; onClose: () => void; theme?: MapTheme }) {
  return (
    <Sheet title="Oyun geçmişi" onClose={onClose}>
      <ol className="flex flex-col gap-1.5">
        {[...log].reverse().map((e) => (
          <li key={e.seq} className="rounded-xl bg-white/5 px-3 py-2 text-[14px] leading-snug">
            <span className="mr-2 text-[11px] font-bold text-[var(--ew-muted)]">{new Date(e.at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
            {themeText(e.text, theme)}
          </li>
        ))}
      </ol>
    </Sheet>
  );
}

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        dur: 2.6 + Math.random() * 2,
        color: ['#f0b94e', '#ff6b5b', '#3fb6ff', '#49d88b', '#ffffff', '#b98cff'][i % 6],
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 z-[45] overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <span key={i} className="ew-confetti" style={{ left: `${b.left}%`, background: b.color, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />
      ))}
    </div>
  );
}

function GameOver({ view, me, eng, onLog, onHome, onClose }: { view: GameCtx['view']; me: number; eng: GameCtx['eng']; onLog: () => void; onHome: () => void; onClose: () => void }) {
  const won = view.winner === me;
  const rows = view.players
    .map((p) => ({
      p,
      worth: netWorth(eng, p.seat),
      props: Object.values(view.props).filter((x) => x.owner === p.seat).length,
      houses: Object.values(view.props).filter((x) => x.owner === p.seat && x.houses < 5).reduce((n, x) => n + x.houses, 0),
      hotels: Object.values(view.props).filter((x) => x.owner === p.seat && x.houses === 5).length,
    }))
    // Winner first, then by net worth; bankrupt players last.
    .sort((a, b) => Number(b.p.seat === view.winner) - Number(a.p.seat === view.winner) || Number(a.p.bankrupt) - Number(b.p.bankrupt) || b.worth - a.worth);
  const champ = view.winner !== null ? view.players[view.winner] : null;
  const mine = rows.find((r) => r.p.seat === me) ?? rows[0];
  const tiles: [string, string][] = [
    ['Servet', money(mine.worth)],
    ['Mülk', String(mine.props)],
    ['Ev · otel', `${mine.houses} · ${mine.hotels}`],
    ['Toplanan kira', money(mine.p.stats.rentReceived)],
    ['Ödenen kira', money(mine.p.stats.rentPaid)],
    ['Takas', String(mine.p.stats.trades)],
  ];
  return (
    <div className="ew-card-reveal ew-victory" role="dialog" aria-label="Oyun sonucu">
      <span className="ew-victory-spot" aria-hidden="true" />
      <div className="ew-panel ew-scroll relative max-h-full w-full max-w-[420px] p-4 text-center min-[360px]:p-5">
        {champ ? (
          <div className="ew-podium" aria-hidden="true">
            <Trophy size={30} className="ew-podium-crown" />
            <span className="ew-podium-chip" style={{ '--ew-seat': champ.color } as React.CSSProperties}>
              <PawnIcon pawn={champ.pawn} size={42} />
            </span>
            <span className="ew-podium-step ew-lilita">1</span>
          </div>
        ) : (
          <Trophy size={44} className="mx-auto text-[var(--ew-gold)]" aria-hidden />
        )}
        <h2 className="ew-lilita mt-3 text-[34px] leading-none">{won ? 'Kazandın!' : view.winner !== null ? `${view.players[view.winner].name} kazandı` : 'Oyun bitti'}</h2>
        {view.startedAt && view.endedAt && <p className="mt-1 text-sm text-[var(--ew-muted)]">Süre: {duration(view.endedAt - view.startedAt)} · {view.turn.number} tur</p>}
        <ol className="mt-4 flex flex-col gap-1.5 text-left" aria-label="Sıralama">
          {rows.map((r, i) => (
            <li key={r.p.seat} className="ew-rank" data-me={r.p.seat === me || undefined} data-bankrupt={r.p.bankrupt || undefined}>
              <span className="ew-rank-no ew-lilita">{i + 1}</span>
              <span className="ew-rank-chip" style={{ '--ew-seat': r.p.color } as React.CSSProperties} aria-hidden="true">
                <PawnIcon pawn={r.p.pawn} size={16} />
              </span>
              {/* Only the name truncates; the (sen) / iflas tags always stay readable. */}
              <span className="flex min-w-0 flex-1 items-baseline font-extrabold">
                <span className="truncate">{r.p.name}</span>
                {r.p.seat === me && <span className="ml-1 shrink-0 text-[11px] text-[var(--ew-muted)]">(sen)</span>}
                {r.p.bankrupt && <span className="ml-1 shrink-0 text-[11px] text-[var(--ew-muted)]">iflas</span>}
              </span>
              <span className="ew-num ew-lilita text-[17px]">{money(r.worth)}</span>
            </li>
          ))}
        </ol>
        <p className="ew-label mt-4 text-left">{mine.p.seat === me ? 'Senin maçın' : `${mine.p.name} · maç özeti`}</p>
        <div className="ew-stat-grid">
          {tiles.map(([label, value]) => (
            <div key={label} className="ew-stat">
              <span className="ew-stat-label">{label}</span>
              <span className="ew-num ew-lilita ew-stat-value">{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" className="ew-btn ew-btn-dark" onClick={onLog}>
            Geçmiş
          </button>
          <button type="button" className="ew-btn ew-shine-btn" onClick={onHome}>
            Yeni oyun
          </button>
        </div>
        <button type="button" className="mt-2 text-sm font-bold text-[var(--ew-muted)] underline" onClick={onClose}>
          Tahtaya bak
        </button>
      </div>
    </div>
  );
}


