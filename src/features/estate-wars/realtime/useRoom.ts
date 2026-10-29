// Estate Wars — keeps one room in sync: server snapshot is the truth, Supabase Realtime pings
// trigger a refetch, polling covers lost pings / no realtime, and reconnects reconcile by version.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Action, LogEntry } from '../engine';
import { ApiError, api, newCommandId, sessions, type Reaction, type RoomSnapshot, type SeatSession } from './api';
import { t } from '../i18n';

export type Conn = 'connecting' | 'live' | 'polling' | 'offline';

export interface RoomApi {
  snap: RoomSnapshot | null;
  conn: Conn;
  error: string | null;
  busy: boolean;
  /** Log entries that arrived with the latest update (for animations). */
  fresh: LogEntry[];
  reactions: Reaction[];
  send: (action: Action) => Promise<boolean>;
  react: (r: string) => Promise<void>;
  refresh: () => Promise<void>;
  clearError: () => void;
  /** Server clock minus device clock (ms), for countdowns such as the auction clock. */
  clockOffset?: number;
}

const POLL_LIVE_MS = 15_000;
const POLL_FALLBACK_MS = 2_500;
/** An open auction runs on a server clock: poll fast enough to see it close on time. */
const POLL_AUCTION_MS = 1_000;
/** During play, even with Realtime "live", poll well inside the auction's opening window in case a ping is lost. */
const POLL_PLAYING_MS = 5_000;

type Channel = { unsubscribe: () => unknown };
type RtClient = { removeChannel: (c: Channel) => unknown };

export function useRoom(session: SeatSession | null, onLost: () => void): RoomApi {
  const [snap, setSnap] = useState<RoomSnapshot | null>(null);
  const [conn, setConn] = useState<Conn>('connecting');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState<LogEntry[]>([]);
  const [reactions, setReactions] = useState<Reaction[]>([]);
  const snapRef = useRef<RoomSnapshot | null>(null);
  const seenReactions = useRef(new Set<string>());
  const inflight = useRef<Promise<void> | null>(null);
  const live = useRef(false);
  const clockOffset = useRef(0);

  const adopt = useCallback((next: RoomSnapshot) => {
    const prev = snapRef.current;
    if (prev && next.version < prev.version) return; // late/out-of-order response
    if (Number.isFinite(next.serverTime)) clockOffset.current = next.serverTime - Date.now();
    if (prev && next.version === prev.version && prev.view.seq === next.view.seq) {
      snapRef.current = { ...prev, presence: next.presence, serverTime: next.serverTime };
      setSnap(snapRef.current);
    } else {
      const lastSeq = prev?.view.seq ?? next.view.seq;
      setFresh(prev ? next.view.log.filter((e) => e.seq > lastSeq) : []);
      snapRef.current = next;
      setSnap(next);
    }
    for (const r of next.reactions ?? []) addReaction(r);
    if (session) sessions.patch(session.roomId, { status: next.view.status, opponent: next.view.players.filter(p => p.seat !== next.seat && p.joined !== false).map(p => p.name).join(', '), savedAt: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const addReaction = (r: Reaction) => {
    if (seenReactions.current.has(r.id)) return;
    seenReactions.current.add(r.id);
    setReactions((list) => [...list.filter((x) => Date.now() - x.at < 8000), { ...r, at: Date.now() }].slice(-6));
  };

  const refresh = useCallback(async () => {
    if (!session) return;
    if (inflight.current) return inflight.current;
    const p = (async () => {
      try {
        const s = await api.state(session.roomId, session.token);
        adopt(s);
        setConn(live.current ? 'live' : 'polling');
      } catch (e) {
        if (e instanceof ApiError && (e.status === 403 || e.status === 404)) onLost();
        else setConn('offline');
      } finally {
        inflight.current = null;
      }
    })();
    inflight.current = p;
    return p;
  }, [session, adopt, onLost]);

  const botPlaying = snap?.view.status === 'playing' && snap.view.players.some(p => p.kind === 'bot');
  const playing = snap?.view.status === 'playing';
  const auctionOpen = playing && snap.view.phase.kind === 'auction';

  // Restart the heartbeat on START: a lobby Realtime timer may still have 15 seconds left.
  // First load + polling + wake-ups.
  useEffect(() => {
    if (!session) return;
    void refresh();
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    const loop = () => {
      timer = setTimeout(
        async () => {
          if (document.visibilityState === 'visible') await refresh();
          if (!stopped) loop();
        },
        botPlaying ? 650 : auctionOpen ? POLL_AUCTION_MS : live.current ? (playing ? POLL_PLAYING_MS : POLL_LIVE_MS) : POLL_FALLBACK_MS,
      );
    };
    loop();
    const wake = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('online', wake);
    window.addEventListener('focus', wake);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('online', wake);
      window.removeEventListener('focus', wake);
    };
  }, [session, refresh, botPlaying, auctionOpen, playing]);

  // Realtime subscription (one per room; cleaned up on leave so reconnects never stack channels).
  const rtKey = snap?.realtime ? `${snap.realtime.url}|${snap.realtime.topic}` : '';
  useEffect(() => {
    const rt = snapRef.current?.realtime;
    if (!rt) return;
    let cancelled = false;
    let client: RtClient | null = null;
    let channel: Channel | null = null;
    void import('@supabase/supabase-js').then(({ createClient }) => {
      if (cancelled) return;
      const c = createClient(rt.url, rt.key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'estate-wars-rt' },
      });
      client = c as unknown as RtClient;
      const ch = c
        .channel(rt.topic, { config: { broadcast: { self: false } } })
        .on('broadcast', { event: 'v' }, (msg: { [key: string]: unknown }) => {
          const v = Number((msg.payload as { v?: number } | undefined)?.v);
          if (!snapRef.current || v > snapRef.current.version) void refresh();
        })
        .on('broadcast', { event: 'react' }, (msg: { [key: string]: unknown }) => {
          const r = msg.payload as Reaction | undefined;
          if (r?.id) addReaction(r);
        })
        .subscribe((status: string) => {
          live.current = status === 'SUBSCRIBED';
          setConn(live.current ? 'live' : 'polling');
          if (live.current) void refresh(); // catch anything missed while connecting
        });
      channel = ch as unknown as Channel;
    });
    return () => {
      cancelled = true;
      live.current = false;
      if (client && channel) void client.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rtKey]);

  const send = useCallback(
    async (action: Action): Promise<boolean> => {
      const s = snapRef.current;
      if (!session || !s) return false;
      setBusy(true);
      try {
        const next = await api.command(session.roomId, session.token, s.version, action, newCommandId());
        adopt(next);
        setError(null);
        return true;
      } catch (e) {
        if (e instanceof ApiError) {
          if (e.snapshot) adopt(e.snapshot);
          setError(e.message);
          if (e.status === 403 || e.status === 404) onLost();
        } else setError(t('err.unexpected'));
        return false;
      } finally {
        setBusy(false);
      }
    },
    [session, adopt, onLost],
  );

  const react = useCallback(
    async (r: string) => {
      if (!session) return;
      try {
        const out = await api.react(session.roomId, session.token, r);
        addReaction(out.reaction);
      } catch {
        // reactions are best-effort
      }
    },
    [session],
  );

  return { snap, conn, error, busy, fresh, reactions, send, react, refresh, clearError: () => setError(null), clockOffset: clockOffset.current };
}

