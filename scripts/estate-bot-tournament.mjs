// Offline benchmark, never a production room: four difficulty policies share identical rules/dice.
// node scripts/estate-bot-tournament.mjs [seed-count=300] [output-json] [max-actions=6000]
import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const out = join(tmpdir(), `estate-bots-${process.pid}.mjs`);
await build({ stdin: { contents: `export * from './src/features/estate-wars/engine/index.ts'; export * from './src/features/estate-wars/engine/bot/index.ts'; export * from './src/features/estate-wars/server/botRunner.ts';`, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out });
const { createGame, addPlayer, applyAction, DEFAULT_SETTINGS, seededRng, botActors, planBotAction, recordBotProgress, monopolyCount } = await import(pathToFileURL(out));
const count = Number(process.argv[2] ?? 300), cap = Number(process.argv[4] ?? 6000);
const levels = ['very_easy', 'easy', 'medium', 'hard'];
const stats = Object.fromEntries(levels.map(level => [level, { wins: 0, actions: 0, bids: 0, purchases: 0, buildings: 0, trades: 0, debtRescues: 0, cashSum: 0, cashSamples: 0, monopoliesSum: 0 }]));
const report = { seeds: count, capActions: cap, finished: 0, capped: 0, stuck: 0, invalid: 0, meanActions: 0, maxDecisionMs: 0, elapsedMs: 0, difficulties: stats, errors: [] };
const start = performance.now();
for (let seed = 0; seed < count; seed++) {
  const dice = seededRng(seed * 1009 + 17), decisions = seededRng(seed * 137 + 89);
  let s = createGame({ name: 'Benchmark host', pawn: 'rocket' }, 0, { ...DEFAULT_SETTINGS, maxPlayers: 4 });
  for (let seat = 1; seat < 4; seat++) s = addPlayer(s, { name: `Bot ${seat}`, pawn: ['rocket', 'crown', 'anchor', 'tulip'][seat] }, 0).state;
  for (let seat = 0; seat < 4; seat++) s = applyAction(s, seat, { type: 'SET_READY', ready: true }, dice, 0);
  s = applyAction(s, 0, { type: 'START' }, dice, 0);
  s.players.forEach((p, seat) => { p.kind = 'bot'; p.difficulty = levels[(seat + seed) % 4]; });
  let actions = 0;
  for (; actions < cap && s.status === 'playing'; actions++) {
    let acted = false;
    for (const seat of botActors(s)) {
      const t = performance.now(), action = planBotAction(s, seat, decisions);
      report.maxDecisionMs = Math.max(report.maxDecisionMs, performance.now() - t);
      if (!action) continue;
      try {
        const next = applyAction(s, seat, action, dice, actions);
        recordBotProgress(s, next, seat, action, actions);
        const row = stats[s.players[seat].difficulty];
        row.actions++; row.cashSum += s.players[seat].cash; row.cashSamples++;
        if (action.type === 'BID') row.bids++;
        if (action.type === 'BUY') row.purchases++;
        if (action.type === 'BUILD') row.buildings++;
        if (action.type === 'ACCEPT_TRADE') row.trades++;
        if (action.type === 'PAY_DEBT') row.debtRescues++;
        s = next; s.log = []; // Only discard old presentation logs; money/rules/cards/seq remain unchanged.
        acted = true; break;
      } catch (error) { report.invalid++; report.errors.push({ seed, seat, action, message: error.message }); break; }
    }
    if (!acted) { report.stuck++; if (report.errors.length < 10) report.errors.push({ seed, phase: s.phase, turn: s.turn }); break; }
  }
  report.meanActions += actions;
  for (const p of s.players) stats[p.difficulty].monopoliesSum += monopolyCount(s, p.seat);
  if (s.status === 'over') { report.finished++; stats[s.players[s.winner].difficulty].wins++; }
  else if (actions >= cap) report.capped++;
  if ((seed + 1) % 25 === 0) console.log(`Seeds ${seed + 1}/${count}; finished=${report.finished}, capped=${report.capped}, stuck=${report.stuck}, invalid=${report.invalid}`);
}
report.elapsedMs = Math.round(performance.now() - start);
report.meanActions = Math.round(report.meanActions / count);
for (const row of Object.values(stats)) { row.winRate = report.finished ? row.wins / report.finished : 0; row.meanCash = Math.round(row.cashSum / Math.max(1, row.cashSamples)); delete row.cashSum; delete row.cashSamples; }
if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (report.invalid || report.stuck) process.exitCode = 1;
