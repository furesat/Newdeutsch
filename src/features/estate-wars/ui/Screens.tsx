// Estate Wars — entry screen, invite/join form and lobby.
import { useEffect, useState } from 'react';
import { Check, Copy, Crown, Link2, Play, Share2, Users } from 'lucide-react';
import { PAWNS, SEAT_COLORS, type LobbySlot } from '../engine';
import { ApiError, api, inviteUrl, newSeatToken, sessions, type SeatSession } from '../realtime/api';
import type { RoomApi } from '../realtime/useRoom';
import { unlockAudio } from '../audio/sound';
import { MAP_THEMES, type MapTheme } from '../engine';
import { PawnIcon } from './icons';
import { LobbySeats, slotsFromPlayers } from './LobbySeats';
import { LANGS, botLabel, mapDetail, mapLabel, pawnName, setLang, useLang, useT } from '../i18n';

const NAME_KEY = 'estate-wars:name';

function lastName(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

function rememberName(n: string) {
  try {
    localStorage.setItem(NAME_KEY, n);
  } catch {
    // ignore
  }
}

/** Türkçe / Deutsch switch; the choice stays on this device. */
export function LangSwitch() {
  const lang = useLang();
  const t = useT();
  return (
    <div className="ew-lang-switch" role="group" aria-label={t('lang.label')}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" className="ew-ghost" aria-pressed={lang === l.id} lang={l.id} onClick={() => setLang(l.id)}>
          <span aria-hidden>{l.flag}</span> {l.label}
        </button>
      ))}
    </div>
  );
}

export function Logo({ big = false }: { big?: boolean }) {
  return (
    <div className="text-center" aria-label="Estate Wars">
      <div className={`ew-display font-bold leading-[0.9] ${big ? 'text-[56px]' : 'text-3xl'}`} style={{ textShadow: '0 4px 0 rgba(0,0,0,.35)' }}>
        ESTATE
        <span className="block text-[var(--ew-gold)]" style={{ fontSize: '1.18em', letterSpacing: '0.04em' }}>
          WARS
        </span>
      </div>
    </div>
  );
}

function PawnPicker({ value, onChange, taken = [] }: { value: string; onChange: (p: string) => void; taken?: string[] }) {
  const t = useT();
  const lang = useLang();
  return (
    <fieldset>
      <legend className="ew-label">{t('pawn.legend')}</legend>
      <div className="ew-pedestal" aria-hidden="true">
        <span className="ew-pedestal-halo" />
        <span key={value} className="ew-pedestal-chip">
          <PawnIcon pawn={value} size={40} />
        </span>
        <span className="ew-pedestal-name ew-lilita">{pawnName(lang, value)}</span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {PAWNS.map((p) => {
          const off = taken.includes(p);
          return (
            <button
              key={p}
              type="button"
              className="ew-ghost aspect-square !min-h-0 !px-0"
              aria-pressed={value === p}
              aria-label={`${pawnName(lang, p)}${off ? t('pawn.taken') : ''}`}
              disabled={off}
              style={{ opacity: off ? 0.3 : 1 }}
              onClick={() => onChange(p)}
            >
              <PawnIcon pawn={p} size={24} />
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function HomeScreen({ go, theme, setTheme }: { go: (path: string) => void; theme: MapTheme; setTheme: (v: MapTheme) => void }) {
  const [name, setName] = useState(lastName);
  const [pawn, setPawn] = useState('rocket');
  const [slots, setSlots] = useState<LobbySlot[]>([{ kind: 'human' }, { kind: 'human' }]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState('');
  const [, bump] = useState(0);
  const list = sessions.list();
  const t = useT();
  const lang = useLang();

  const create = async () => {
    unlockAudio();
    setBusy(true);
    setError(null);
    try {
      const r = await api.create(name.trim(), pawn, theme, [{ kind: 'human' }, ...slots.slice(1)]);
      rememberName(name.trim());
      sessions.save({ roomId: r.roomId, token: r.token, seat: 0, name: name.trim(), invite: r.invite, status: 'lobby' });
      go(`/private/estate-wars/room/${r.roomId}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t('home.createFailed'));
    } finally {
      setBusy(false);
    }
  };

  const openLink = () => {
    const m = link.match(/room\/([a-z0-9]{10})(?:\?(?:.*&)?davet=([A-Za-z0-9_-]+))?/);
    if (!m) {
      setError(t('home.pasteLink'));
      return;
    }
    go(`/private/estate-wars/room/${m[1]}${m[2] ? `?davet=${m[2]}` : ''}`);
  };

  return (
    <div className="ew-safe ew-scroll flex h-full flex-col items-center">
      <div className="flex w-full max-w-[440px] flex-col gap-5 py-6">
        <LangSwitch />
        <Logo big />
        <p className="text-center text-[15px] text-[var(--ew-muted)]">{t('home.tagline')}</p>

        <section className="ew-panel flex flex-col gap-4 p-4">
          <h1 className="ew-display text-xl font-bold">{t('home.createTitle')}</h1>
          <div>
            <label className="ew-label" htmlFor="ew-name">
              {t('home.yourName')}
            </label>
            <input id="ew-name" className="ew-input" maxLength={18} autoComplete="nickname" value={name} placeholder={t('home.namePlaceholder')} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <p className="ew-label mb-2">{t('home.routeQuestion')}</p>
            <div className="ew-theme-grid" role="group" aria-label={t('home.routeGroup')}>
              {MAP_THEMES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="ew-theme-choice"
                  data-active={theme === m.id}
                  aria-pressed={theme === m.id}
                  onClick={() => setTheme(m.id)}
                >
                  <span className="ew-theme-icon" aria-hidden>{m.icon}</span>
                  <span className="flex flex-col items-start">
                    <strong>{mapLabel(lang, m.id)}</strong>
                    <small>{mapDetail(lang, m.id)}</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-[var(--ew-muted)]">{t('home.routeNote')}</p>
          </div>
          <PawnPicker value={pawn} onChange={setPawn} taken={slots.filter(s => s.kind === 'bot').map(s => s.pawn!).filter(Boolean)} />
          <LobbySeats slots={[{ kind: 'human', name, pawn, color: SEAT_COLORS[0] }, ...slots.slice(1)]} onChange={setSlots} disabled={busy} />
          <button type="button" className="ew-btn ew-btn-big ew-shine-btn" disabled={busy || !name.trim()} onClick={() => void create()}>
            <Crown size={22} /> {t('home.create')}
          </button>
        </section>

        <section className="ew-panel flex flex-col gap-3 p-4">
          <h2 className="ew-display text-lg font-bold">{t('home.joinTitle')}</h2>
          <label className="ew-label m-0" htmlFor="ew-link">
            {t('home.inviteLink')}
          </label>
          <div className="flex gap-2">
            <input id="ew-link" className="ew-input" value={link} placeholder="https://…/room/…?davet=…" onChange={(e) => setLink(e.target.value)} />
            <button type="button" className="ew-btn ew-btn-dark shrink-0" onClick={openLink} aria-label={t('home.openLink')}>
              <Link2 size={20} />
            </button>
          </div>
        </section>

        {list.length > 0 && (
          <section className="ew-panel flex flex-col gap-2 p-4">
            <h2 className="ew-display text-lg font-bold">{t('home.ongoing')}</h2>
            {list.map((s) => (
              <div key={s.roomId} className="flex items-center gap-2">
                <button type="button" className="ew-ghost flex-1 justify-between text-left" onClick={() => go(`/private/estate-wars/room/${s.roomId}`)}>
                  <span>
                    {s.name} {s.opponent ? t('home.vs', { name: s.opponent }) : t('home.waitingOpponent')}
                  </span>
                  <span className="text-xs text-[var(--ew-muted)]">{t(s.status === 'over' ? 'home.status.over' : s.status === 'playing' ? 'home.status.playing' : 'home.status.lobby')}</span>
                </button>
                {s.status === 'over' && (
                  <button type="button" className="ew-ghost" aria-label={t('home.remove')} onClick={() => { sessions.remove(s.roomId); bump((n) => n + 1); }}>
                    ×
                  </button>
                )}
              </div>
            ))}
          </section>
        )}
        {error && (
          <p className="ew-panel p-3 text-center font-bold text-[var(--ew-bad)]" role="alert">
            {error}
          </p>
        )}
        <a href="/spiele" className="text-center text-sm font-bold text-[var(--ew-muted)] underline">
          {t('home.otherGames')}
        </a>
      </div>
    </div>
  );
}

export function JoinScreen({ roomId, invite, onJoined, go }: { roomId: string; invite: string; onJoined: (s: SeatSession) => void; go: (p: string) => void }) {
  const [name, setName] = useState(lastName);
  const [pawn, setPawn] = useState('tulip');
  const [peek, setPeek] = useState<{ host: string; taken: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const t = useT();
  // Same seat key for every attempt in this tab (a lost join response can be retried safely).
  const [seatToken] = useState(() => {
    const k = `estate-wars:join:${roomId}`;
    try {
      const v = sessionStorage.getItem(k);
      if (v) return v;
      const t = newSeatToken();
      sessionStorage.setItem(k, t);
      return t;
    } catch {
      return newSeatToken();
    }
  });

  useEffect(() => {
    // A previous attempt in this tab may already hold the seat (its response got lost): adopt it.
    api
      .state(roomId, seatToken)
      .then((r) => {
        const s: SeatSession = { roomId, token: seatToken, seat: r.seat, name: r.view.players[r.seat]?.name ?? '', savedAt: Date.now(), status: r.view.status, opponent: r.view.players[0]?.name };
        sessions.save(s);
        onJoined(s);
      })
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, seatToken]);

  useEffect(() => {
    api
      .peek(roomId, invite)
      .then((p) => {
        setPeek(p);
        if (p.taken.includes('tulip')) setPawn(['rocket', 'crown', 'anchor', 'guitar', 'teapot'].find((x) => !p.taken.includes(x)) ?? 'crown');
      })
      .catch((e) => setError(e instanceof ApiError ? e.message : t('join.openFailed')));
  }, [roomId, invite]);

  const join = async () => {
    unlockAudio();
    setBusy(true);
    setError(null);
    try {
      const r = await api.join(roomId, invite, name.trim(), pawn, seatToken);
      rememberName(name.trim());
      const s: SeatSession = { roomId, token: r.token, seat: r.seat, name: name.trim(), savedAt: Date.now(), status: r.view.status, opponent: r.view.players[0]?.name };
      sessions.save(s);
      onJoined(s);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t('join.failed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ew-safe ew-scroll flex h-full flex-col items-center">
      <div className="flex w-full max-w-[440px] flex-col gap-5 py-6">
        <LangSwitch />
        <Logo big />
        <section className="ew-panel flex flex-col gap-4 p-4">
          <h1 className="ew-display text-xl font-bold">{peek ? t('join.invitedBy', { host: peek.host }) : t('join.invite')}</h1>
          <div>
            <label className="ew-label" htmlFor="ew-jname">
              {t('home.yourName')}
            </label>
            <input id="ew-jname" className="ew-input" maxLength={18} autoComplete="nickname" value={name} placeholder={t('join.namePlaceholder')} onChange={(e) => setName(e.target.value)} />
          </div>
          <PawnPicker value={pawn} onChange={setPawn} taken={peek?.taken} />
          <button type="button" className="ew-btn ew-btn-big ew-btn-green" disabled={busy || !name.trim() || !peek} onClick={() => void join()}>
            <Users size={22} /> {t('join.sit')}
          </button>
        </section>
        {error && (
          <div className="ew-panel flex flex-col gap-3 p-4 text-center" role="alert">
            <p className="font-bold text-[var(--ew-bad)]">{error}</p>
            <button type="button" className="ew-btn ew-btn-dark" onClick={() => go('/private/estate-wars')}>
              {t('common.mainMenu')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function LobbyScreen({ room, session, go }: { room: RoomApi; session: SeatSession; go: (p: string) => void }) {
  const snap = room.snap!;
  const v = snap.view;
  const me = v.players[snap.seat];
  const [invite, setInvite] = useState(session.invite ?? '');
  const [copied, setCopied] = useState(false);
  const full = v.players.length >= v.settings.maxPlayers && v.players.every(p => p.joined !== false);
  const [draft, setDraft] = useState(() => slotsFromPlayers(v.players, v.settings.maxPlayers));
  const [edited, setEdited] = useState(false);
  // A new room version (a guest joins or toggles ready) keeps the host's unapplied seat edits;
  // only seats now held by joined humans take the server's values.
  useEffect(() => {
    const server = slotsFromPlayers(v.players, v.settings.maxPlayers);
    setDraft(d => !edited || d.length !== server.length ? server
      : d.map((slot, i) => (v.players[i] && v.players[i].kind !== 'bot' && v.players[i].joined !== false ? server[i] : slot)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v.players, v.settings.maxPlayers]);
  const t = useT();
  const lang = useLang();
  const editDraft = (slots: LobbySlot[]) => { setDraft(slots); setEdited(true); };
  const applySeats = async () => { if (await room.send({ type: 'CONFIGURE_LOBBY', slots: draft })) setEdited(false); };
  const url = invite ? inviteUrl(snap.roomId, invite) : '';

  const newInvite = async () => {
    try {
      const r = await api.invite(session.roomId, session.token);
      setInvite(r.invite);
      sessions.patch(session.roomId, { invite: r.invite });
    } catch (e) {
      alert(e instanceof ApiError ? e.message : t('lobby.linkFailed'));
    }
  };

  const share = async () => {
    if (!url) return;
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title: 'Estate Wars', text: t('lobby.shareText', { name: me.name }), url });
        return;
      } catch {
        // cancelled → fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t('common.copyPrompt'), url);
    }
  };

  const everyoneReady = full && v.players.every((p) => p.ready);
  return (
    <div className="ew-safe ew-scroll flex h-full flex-col items-center">
      <div className="flex w-full max-w-[440px] flex-col gap-4 py-6">
        <LangSwitch />
        <Logo />
        <section className="ew-panel p-4">
          <h1 className="ew-display mb-1 text-xl font-bold">{t('lobby.table')}</h1>
          <p className="mb-3 text-sm text-[var(--ew-muted)]">{MAP_THEMES.find((m) => m.id === (v.settings.mapTheme ?? 'mixed'))?.icon} {mapLabel(lang, v.settings.mapTheme ?? 'mixed')}</p>
          <ul className="flex flex-col gap-2">
            {Array.from({ length: v.settings.maxPlayers }, (_, i) => v.players[i]).map((p, i) => (
              <li key={i} className="ew-lobby-seat" data-empty={!(p && p.joined !== false) || undefined} data-ready={(p && p.joined !== false && p.ready) || undefined}>
                {p && p.joined !== false ? (
                  <>
                    <span className="ew-rank-chip ew-seat-chip" style={{ '--ew-seat': p.color } as React.CSSProperties} aria-hidden="true">
                      <PawnIcon pawn={p.pawn} size={20} />
                    </span>
                    <span className="flex-1 font-extrabold">
                      {p.name} {p.kind === 'bot' && <small className="block text-xs text-[var(--ew-muted)]">{t('lobby.botTag', { level: botLabel(lang, p.difficulty ?? 'medium') })}</small>} {p.seat === snap.seat && <span className="text-xs text-[var(--ew-muted)]">{t('common.you')}</span>}
                    </span>
                    <span className="ew-ready-pill" data-ready={p.ready}>{p.ready ? t('lobby.ready') : t('lobby.preparing')}</span>
                  </>
                ) : (
                  <>
                    <span className="ew-seat-empty" aria-hidden="true" />
                    <span className="flex-1 py-2 font-bold text-[var(--ew-muted)]">{t('lobby.waiting')}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>

        {!full && snap.seat === 0 && (
          <section className="ew-panel flex flex-col gap-3 p-4">
            <h2 className="ew-display text-lg font-bold">{t('lobby.inviteTitle')}</h2>
            <p className="text-sm text-[var(--ew-muted)]">{t('lobby.inviteNote')}</p>
            {url ? (
              <>
                <p className="break-all rounded-xl bg-black/30 p-3 text-xs">{url}</p>
                <button type="button" className="ew-btn" onClick={() => void share()}>
                  {copied ? <Check size={18} /> : 'share' in navigator ? <Share2 size={18} /> : <Copy size={18} />}
                  {copied ? t('common.copied') : t('lobby.share')}
                </button>
              </>
            ) : null}
            <button type="button" className="ew-btn ew-btn-dark" onClick={() => void newInvite()}>
              <Link2 size={18} /> {url ? t('lobby.newLink') : t('lobby.createLink')}
            </button>
          </section>
        )}

        {snap.seat === 0 && <section className="ew-panel flex flex-col gap-3 p-4">
          <LobbySeats slots={draft} onChange={editDraft} locked={v.players.filter(p => p.kind !== 'bot' && p.joined !== false).map(p => p.seat)} disabled={room.busy} />
          <button type="button" className="ew-btn ew-btn-dark" disabled={room.busy} onClick={() => void applySeats()}>{t('lobby.applySeats')}</button>
        </section>}
        <section className="ew-panel flex flex-col gap-2 p-4">
          <button type="button" className={`ew-btn ${me.ready ? 'ew-btn-dark' : 'ew-btn-green'}`} disabled={room.busy} onClick={() => void room.send({ type: 'SET_READY', ready: !me.ready })}>
            <Check size={18} /> {me.ready ? t('lobby.notReady') : t('lobby.imReady')}
          </button>
          <button type="button" className={`ew-btn ew-btn-big ${everyoneReady ? 'ew-shine-btn' : ''}`} disabled={snap.seat !== 0 || !everyoneReady || room.busy} onClick={() => { unlockAudio(); void room.send({ type: 'START' }); }}>
            <Play size={22} /> {t('lobby.start')}
          </button>
          {!everyoneReady && <p className="text-center text-sm text-[var(--ew-muted)]">{t('lobby.startNote')}</p>}
        </section>
        <button type="button" className="text-sm font-bold text-[var(--ew-muted)] underline" onClick={() => go('/private/estate-wars')}>
          {t('common.mainMenu')}
        </button>
        {room.error && (
          <p className="ew-panel p-3 text-center font-bold text-[var(--ew-bad)]" role="alert">
            {room.error}
          </p>
        )}
      </div>
    </div>
  );
}

