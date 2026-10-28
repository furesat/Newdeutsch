// Estate Wars — private, standalone 2–4 participant human/bot board game (no Deutsch da! chrome, noindex, own look).
// Routes: /private/estate-wars (menu) · /private/estate-wars/room/:roomId[?davet=…]
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { sessions, type SeatSession } from './realtime/api';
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

function Room({ roomId, invite, go, onTheme }: { roomId: string; invite: string | null; go: (p: string) => void; onTheme: (theme: MapTheme) => void }) {
  const [session, setSession] = useState<SeatSession | null>(() => sessions.get(roomId) ?? null);
  const [lost, setLost] = useState(false);
  const onLost = useCallback(() => setLost(true), []);
  const room = useRoom(lost ? null : session, onLost);
  const currentTheme = room.snap?.view.settings.mapTheme;
  useEffect(() => { if (currentTheme) onTheme(mapTheme(currentTheme)); }, [currentTheme, onTheme]);

  if (!session) {
    if (invite) return <JoinScreen roomId={roomId} invite={invite} onJoined={(s) => { setSession(s); go(`/private/estate-wars/room/${roomId}`); }} go={go} />;
    return <Message title="Bu masaya bu cihazdan erişimin yok" text="Masaya ancak davet bağlantısıyla ya da masayı kurduğun cihazdan girebilirsin. Ev sahibinden yeni bir davet bağlantısı iste." go={go} />;
  }
  if (lost) return <Message title="Masa bulunamadı" text="Bu masa silinmiş ya da bu cihazın koltuğu artık geçerli değil." go={go} onForget={() => { sessions.remove(roomId); go('/private/estate-wars'); }} />;
  if (!room.snap)
    return (
      <div className="grid h-full place-items-center">
        <div className="flex flex-col items-center gap-3">
          <Logo />
          <p className="animate-pulse text-sm font-bold text-[var(--ew-muted)]">{room.conn === 'offline' ? 'Bağlantı bekleniyor…' : 'Masa yükleniyor…'}</p>
        </div>
      </div>
    );
  if (room.snap.view.status === 'lobby') return <LobbyScreen room={room} session={session} go={go} />;
  return <Game room={room} onHome={() => go('/private/estate-wars')} onResign={() => void room.send({ type: 'RESIGN' })} />;
}

function Message({ title, text, go, onForget }: { title: string; text: string; go: (p: string) => void; onForget?: () => void }) {
  return (
    <div className="ew-safe grid h-full place-items-center">
      <div className="ew-panel flex max-w-[420px] flex-col gap-3 p-5 text-center">
        <Logo />
        <h1 className="ew-display text-xl font-bold">{title}</h1>
        <p className="text-[15px] text-[var(--ew-muted)]">{text}</p>
        <button type="button" className="ew-btn" onClick={() => go('/private/estate-wars')}>
          Ana menü
        </button>
        {onForget && (
          <button type="button" className="ew-btn ew-btn-dark" onClick={onForget}>
            Bu masayı listeden kaldır
          </button>
        )}
      </div>
    </div>
  );
}

export default function EstateWarsApp() {
  useFonts();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const go = useCallback((p: string) => navigate(p), [navigate]);
  const route = useMemo(() => {
    const m = pathname.match(/^\/private\/estate-wars\/room\/([a-z0-9]{10})\/?$/);
    return m ? { roomId: m[1], invite: new URLSearchParams(search).get('davet') } : null;
  }, [pathname, search]);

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
        {route ? <Room key={route.roomId} roomId={route.roomId} invite={route.invite} go={go} onTheme={setTheme} /> : <HomeScreen go={go} theme={theme} setTheme={setTheme} />}
      </main>
    </MotionContext.Provider>
  );
}

