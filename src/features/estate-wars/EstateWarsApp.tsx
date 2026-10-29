// Estate Wars — private, standalone 2–4 participant human/bot board game (no Deutsch da! chrome, noindex, own look).
// Routes: /private/estate-wars (menu) · /private/estate-wars/room/:roomId[?davet=…]
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ApiError, api, seatTokenFromHash, sessions, type SeatSession } from './realtime/api';
import { useT } from './i18n';
import { useRoom } from './realtime/useRoom';
import { Game } from './ui/Game';
import { HomeScreen, JoinScreen, LobbyScreen, Logo } from './ui/Screens';
import { MOTION_PREF, MotionContext, readMotion } from './ui/motion';
import './ui/estate.css';
import { mapTheme, type MapTheme } from './engine';

const FONTS_ID = 'estate-wars-fonts';


function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONTS_ID)) return;
    const l = document.createElement('link');
    l.id = FONTS_ID;
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Lilita+One&family=Nunito:wght@600;700;800;900&display=swap';
    document.head.appendChild(l);
  }, []);
}

function Room({ roomId, invite, seatToken, go, onTheme }: { roomId: string; invite: string | null; seatToken: string | null; go: (p: string) => void; onTheme: (theme: MapTheme) => void }) {
  const [session, setSession] = useState<SeatSession | null>(() => sessions.get(roomId) ?? null);
  // The token from a seat link stays in memory only (the hash is dropped at once), so a failed claim can be retried.
  const [claim, setClaim] = useState<'checking' | 'invalid' | 'offline' | null>(() => (seatToken ? 'checking' : null));
  const [attempt, setAttempt] = useState(0);
  const t = useT();
  useEffect(() => {
    if (seatToken) history.replaceState(history.state, '', location.pathname + location.search);
  }, [seatToken]);
  useEffect(() => {
    if (!seatToken) return;
    let cancelled = false;
    api.state(roomId, seatToken).then(
      (snap) => {
        if (cancelled) return;
        const s: SeatSession = { roomId, token: seatToken, seat: snap.seat, name: snap.view.players[snap.seat]?.name ?? 'Oyuncu', status: snap.view.status, savedAt: Date.now() };
        sessions.save(s);
        setSession(s);
        setClaim(null);
      },
      (e) => { if (!cancelled) setClaim(e instanceof ApiError && (e.status === 403 || e.status === 404) ? 'invalid' : 'offline'); },
    );
    return () => { cancelled = true; };
  }, [roomId, seatToken, attempt]);

  // While a seat link is being claimed, no old seat of this device keeps polling or sending moves.
  if (claim === 'checking') return <Message title={t('app.claiming')} text={t('app.claimingText')} go={go} />;
  if (claim === 'offline')
    return <Message title={t('app.claimOfflineTitle')} text={t('app.claimOfflineText')} go={go} onRetry={() => { setClaim('checking'); setAttempt(n => n + 1); }} />;
  if (claim === 'invalid')
    return <Message title={t('app.claimInvalidTitle')} text={t('app.claimInvalidText')} go={go} />;
  if (!session) {
    if (invite) return <JoinScreen roomId={roomId} invite={invite} onJoined={(s) => { setSession(s); go(`/private/estate-wars/room/${roomId}`); }} go={go} />;
    return <Message title={t('app.noAccessTitle')} text={t('app.noAccessText')} go={go} />;
  }
  // Keyed by token: a different seat starts from a fresh room state, never a snapshot of the previous seat.
  return <SeatRoom key={session.token} roomId={roomId} session={session} go={go} onTheme={onTheme} />;
}

function SeatRoom({ roomId, session, go, onTheme }: { roomId: string; session: SeatSession; go: (p: string) => void; onTheme: (theme: MapTheme) => void }) {
  const [lost, setLost] = useState(false);
  const onLost = useCallback(() => setLost(true), []);
  const t = useT();
  const room = useRoom(lost ? null : session, onLost);
  const currentTheme = room.snap?.view.settings.mapTheme;
  useEffect(() => { if (currentTheme) onTheme(mapTheme(currentTheme)); }, [currentTheme, onTheme]);

  if (lost) return <Message title={t('app.lostTitle')} text={t('app.lostText')} go={go} onForget={() => { sessions.remove(roomId); go('/private/estate-wars'); }} />;
  if (!room.snap)
    return (
      <div className="grid h-full place-items-center">
        <div className="flex flex-col items-center gap-3">
          <Logo />
          <p className="animate-pulse text-sm font-bold text-[var(--ew-muted)]">{t(room.conn === 'offline' ? 'app.waitingConn' : 'app.loading')}</p>
        </div>
      </div>
    );
  if (room.snap.view.status === 'lobby') return <LobbyScreen room={room} session={session} go={go} />;
  return <Game room={room} onHome={() => go('/private/estate-wars')} onResign={() => void room.send({ type: 'RESIGN' })} />;
}

function Message({ title, text, go, onForget, onRetry }: { title: string; text: string; go: (p: string) => void; onForget?: () => void; onRetry?: () => void }) {
  const t = useT();
  return (
    <div className="ew-safe grid h-full place-items-center">
      <div className="ew-panel flex max-w-[420px] flex-col gap-3 p-5 text-center">
        <Logo />
        <h1 className="ew-display text-xl font-bold">{title}</h1>
        <p className="text-[15px] text-[var(--ew-muted)]">{text}</p>
        {onRetry && (
          <button type="button" className="ew-btn" onClick={onRetry}>
            {t('common.retry')}
          </button>
        )}
        <button type="button" className={onRetry ? 'ew-btn ew-btn-dark' : 'ew-btn'} onClick={() => go('/private/estate-wars')}>
          {t('common.mainMenu')}
        </button>
        {onForget && (
          <button type="button" className="ew-btn ew-btn-dark" onClick={onForget}>
            {t('app.forget')}
          </button>
        )}
      </div>
    </div>
  );
}

export default function EstateWarsApp() {
  useFonts();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const go = useCallback((p: string) => navigate(p), [navigate]);
  const route = useMemo(() => {
    const m = pathname.match(/^\/private\/estate-wars\/room\/([a-z0-9]{10})\/?$/);
    return m ? { roomId: m[1], invite: new URLSearchParams(search).get('davet'), seatToken: seatTokenFromHash(hash) } : null;
  }, [pathname, search, hash]);

  useEffect(() => {
    // Full-screen game: keep the page itself from scrolling or rubber-banding behind it.
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  const [reduced, setReducedState] = useState(readMotion);
  const [theme, setTheme] = useState<MapTheme>('mixed');
  const motion = useMemo(
    () => ({
      reduced,
      setReduced: (v: boolean) => {
        setReducedState(v);
        try {
          localStorage.setItem(MOTION_PREF, v ? 'reduce' : 'full');
        } catch {
          // ignore
        }
      },
    }),
    [reduced],
  );

  return (
    <MotionContext.Provider value={motion}>
      <main className="ew" data-map={theme} data-motion={reduced ? 'reduce' : 'full'}>
        {route ? <Room key={route.roomId} roomId={route.roomId} invite={route.invite} seatToken={route.seatToken} go={go} onTheme={setTheme} /> : <HomeScreen go={go} theme={theme} setTheme={setTheme} />}
      </main>
    </MotionContext.Provider>
  );
}

