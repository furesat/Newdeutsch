// Development-only fixture: production build entrypoints never import this file.
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Game } from '../../src/features/estate-wars/ui/Game';
import { started } from '../../src/features/estate-wars/tests/helpers';
import { mapTheme, toPublicView, SEAT_COLORS, type LogEntry } from '../../src/features/estate-wars/engine';
import { setLang } from '../../src/features/estate-wars/i18n';
import type { RoomApi } from '../../src/features/estate-wars/realtime/useRoom';
import '../../src/features/estate-wars/ui/tailwind.css';
import '../../src/features/estate-wars/ui/estate.css';
setLang(new URLSearchParams(location.search).get('lang') === 'de' ? 'de' : 'tr');
const state = started();
state.settings.mapTheme = mapTheme(new URLSearchParams(location.search).get('theme'));
for (const [index, property] of Object.entries(state.props)) {
  property.owner = 0;
  property.houses = Number(index) % 6;
}
const count = Number(new URLSearchParams(location.search).get('players') || 2);
if (count === 3 || count === 4) {
  state.settings.maxPlayers = count;
  for (let seat = 2; seat < count; seat++) state.players.push({ ...structuredClone(state.players[0]), seat, name: `Bot ${seat}`, pawn: ['rocket', 'tulip', 'crown', 'anchor'][seat], color: SEAT_COLORS[seat] });
  state.players.slice(1).forEach(p => { p.kind = 'bot'; p.difficulty = 'hard'; });
}
state.players.forEach(p => { p.position = 23; });
state.players[0].position = 23;
state.players[1].position = 23;
function Fixture() {
  const [snap, setSnap] = useState({ view: toPublicView(state), fresh: [] as LogEntry[] });
  useEffect(() => {
    const update = (event: Event) => {
      const { position, animate } = (event as CustomEvent<{ position: number; animate?: boolean }>).detail;
      setSnap(old => {
        const view = structuredClone(old.view);
        const from = view.players[0].position;
        view.players.forEach(p => { p.position = position; });
        const fresh: LogEntry[] = animate ? [{ seq: 999, at: Date.now(), kind: 'move', seat: 0, from, to: position, text: 'Test hareketi' }] : [];
        return { view, fresh };
      });
    };
    window.addEventListener('estate-fixture-position', update);
    return () => window.removeEventListener('estate-fixture-position', update);
  }, []);
  const room: RoomApi = {
    snap: { roomId: 'fixture', version: 1, seat: 0, view: snap.view, presence: [], reactions: [], realtime: null, serverTime: 1 },
    conn: 'live', busy: false, error: null, fresh: snap.fresh, reactions: [],
    send: async () => true, react: async () => {}, refresh: async () => {}, clearError: () => {},
  };
  return <div className="ew" data-map={state.settings.mapTheme}><Game room={room} onHome={() => {}} onResign={() => {}} /></div>;
}
createRoot(document.getElementById('root')!).render(<Fixture />);
