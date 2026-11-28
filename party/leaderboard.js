// ── Science Bowl Online Arena — Leaderboard (Cloudflare Durable Object) ───────
//
// Singleton DO at /parties/leaderboard/global.
//
// Identity model: a callsign is claimed once, first-come-first-served. Claiming
// mints a secret token that the browser keeps in localStorage; every later
// action must present it. There are no passwords and no recovery — whoever
// holds the token owns the name.
//
// Score authority: clients never report their own scores. GameRoom verifies a
// player's token when they connect, and submits results itself when the game
// ends. The /verify and /submit actions are unreachable from the public router
// (see worker.js) — only direct DO-to-DO calls can use them.

import { hasBlockedWord } from './blocklist.js';

const NAME_RE    = /^[A-Z0-9_][A-Z0-9_ -]{1,14}[A-Z0-9_]$/; // 3–16 chars
const MIN_ROUNDS = 5;   // shorter games don't count, to stop score farming
const MIN_PLAYERS = 2;  // solo games don't count either
const WEEK_MS    = 7 * 24 * 60 * 60 * 1000;

const DETAIL_COLUMNS = [
  ['opp_score',   'INTEGER'],
  ['detailed',    'INTEGER NOT NULL DEFAULT 0'],
  ['buzzes',      'INTEGER NOT NULL DEFAULT 0'],
  ['correct',     'INTEGER NOT NULL DEFAULT 0'],
  ['wrong',       'INTEGER NOT NULL DEFAULT 0'],
  ['timeouts',    'INTEGER NOT NULL DEFAULT 0'],
  ['early',       'INTEGER NOT NULL DEFAULT 0'],
  ['pts',         'INTEGER NOT NULL DEFAULT 0'],
  ['buzz_ms_sum', 'INTEGER NOT NULL DEFAULT 0'],
  ['buzz_n',      'INTEGER NOT NULL DEFAULT 0'],
  ['subjects',    'TEXT'],
];

// Whole number in [0, max]; anything else becomes 0.
function count(v, max = 1000) {
  const n = Math.trunc(Number(v));
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0;
}

// { "Physics": { right, missed } } — keep it small and well-formed.
function cleanSubjects(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const out = {};
  for (const [k, v] of Object.entries(raw).slice(0, 12)) {
    const key = String(k).slice(0, 40);
    if (!key || !v || typeof v !== 'object') continue;
    out[key] = { right: count(v.right, 100), missed: count(v.missed, 100) };
  }
  return Object.keys(out).length ? JSON.stringify(out) : null;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function normalize(name) {
  return (name || '').trim().toUpperCase().replace(/\s+/g, ' ').slice(0, 16);
}

export class Leaderboard {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.sql = state.storage.sql;

    state.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS users (
        name_lc    TEXT PRIMARY KEY,
        name       TEXT NOT NULL,
        token      TEXT NOT NULL,
        created_at INTEGER NOT NULL
      )`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS results (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        name_lc   TEXT NOT NULL,
        score     INTEGER NOT NULL,
        won       INTEGER NOT NULL,
        rounds    INTEGER NOT NULL,
        level     TEXT,
        played_at INTEGER NOT NULL
      )`);
      this.sql.exec(`CREATE INDEX IF NOT EXISTS idx_results_name ON results(name_lc)`);
      this.sql.exec(`CREATE INDEX IF NOT EXISTS idx_results_time ON results(played_at)`);

      // Per-player detail for profile pages. Added after launch, so older
      // rows have detailed = 0 and these columns empty.
      const have = new Set(this.sql.exec(`PRAGMA table_info(results)`).toArray().map(c => c.name));
      for (const [col, type] of DETAIL_COLUMNS) {
        if (!have.has(col)) this.sql.exec(`ALTER TABLE results ADD COLUMN ${col} ${type}`);
      }

      // 1 = only the callsign's owner can see their profile page.
      const userCols = new Set(this.sql.exec(`PRAGMA table_info(users)`).toArray().map(c => c.name));
      if (!userCols.has('private')) {
        this.sql.exec(`ALTER TABLE users ADD COLUMN private INTEGER NOT NULL DEFAULT 0`);
      }
    });
  }

  row(query, ...bind) {
    const out = this.sql.exec(query, ...bind).toArray();
    return out.length ? out[0] : null;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const action = url.searchParams.get('action') || '';

    if (request.method === 'GET') {
      if (action === 'check') return this.check(url.searchParams.get('name'));
      if (action === 'top')   return this.top(url.searchParams.get('range'));
      if (action === 'profile') return this.profile(url.searchParams.get('name'));
      return json({ error: 'Unknown action' }, 404);
    }

    if (request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
      if (action === 'claim')  return this.claim(body);
      if (action === 'profile') return this.profile(body.name, body.token);
      if (action === 'privacy') return this.setPrivacy(body);
      if (action === 'verify') return this.verify(body);
      if (action === 'submit') return this.submit(body);
      return json({ error: 'Unknown action' }, 404);
    }

    return json({ error: 'Not found' }, 404);
  }

  // ── identity ───────────────────────────────────────────────────────────────

  // Is this callsign free? Used for live feedback while typing.
  check(rawName) {
    const name = normalize(rawName);
    if (!NAME_RE.test(name)) {
      return json({ available: false, reason: 'invalid' });
    }
    if (hasBlockedWord(name)) return json({ available: false, reason: 'blocked' });
    const taken = this.row(`SELECT 1 FROM users WHERE name_lc = ?`, name.toLowerCase());
    return json({ available: !taken, reason: taken ? 'taken' : null });
  }

  // Claim a new callsign, or re-authenticate an existing one with its token.
  claim({ name: rawName, token }) {
    const name = normalize(rawName);
    if (!NAME_RE.test(name)) {
      return json({ ok: false, reason: 'invalid',
        error: 'Use 3–16 characters: letters, numbers, spaces, _ or -.' }, 400);
    }
    if (hasBlockedWord(name)) {
      return json({ ok: false, reason: 'blocked',
        error: "That name isn't allowed. Pick another." }, 400);
    }

    const nameLc = name.toLowerCase();
    const existing = this.row(`SELECT name, token FROM users WHERE name_lc = ?`, nameLc);

    if (existing) {
      // Already claimed. Only the token holder gets back in.
      if (token && token === existing.token) {
        return json({ ok: true, name: existing.name, token: existing.token, returning: true });
      }
      return json({ ok: false, reason: 'taken',
        error: 'That name is already taken. Pick another.' }, 409);
    }

    const fresh = crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '');
    this.sql.exec(
      `INSERT INTO users (name_lc, name, token, created_at) VALUES (?, ?, ?, ?)`,
      nameLc, name, fresh, Date.now()
    );
    return json({ ok: true, name, token: fresh, returning: false });
  }

  // Internal: does this (name, token) pair own the callsign?
  verify({ name: rawName, token }) {
    const name = normalize(rawName);
    if (!name || !token) return json({ ok: false });
    const user = this.row(`SELECT name, token FROM users WHERE name_lc = ?`, name.toLowerCase());
    return json({ ok: !!user && user.token === token, name: user ? user.name : null });
  }

  // ── results ────────────────────────────────────────────────────────────────

  // Internal: GameRoom reports a finished game. Never called by a browser.
  submit({ entries, rounds, level, players }) {
    if (!Array.isArray(entries) || !entries.length) return json({ ok: false });
    if ((rounds || 0) < MIN_ROUNDS)   return json({ ok: false, reason: 'too-short' });
    if ((players || 0) < MIN_PLAYERS) return json({ ok: false, reason: 'too-few-players' });

    const now = Date.now();
    let written = 0;

    for (const e of entries) {
      const name = normalize(e.name);
      if (!name) continue;
      const nameLc = name.toLowerCase();
      // Trust nothing that isn't a claimed callsign.
      const user = this.row(`SELECT token FROM users WHERE name_lc = ?`, nameLc);
      if (!user || user.token !== e.token) continue;

      const d = e.detail && typeof e.detail === 'object' ? e.detail : null;
      this.sql.exec(
        `INSERT INTO results (name_lc, score, won, rounds, level, played_at,
                              opp_score, detailed, buzzes, correct, wrong, timeouts,
                              early, pts, buzz_ms_sum, buzz_n, subjects)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        nameLc, Math.trunc(e.score) || 0, e.won ? 1 : 0,
        Math.trunc(rounds) || 0, level || null, now,
        Number.isFinite(Number(e.oppScore)) ? Math.trunc(e.oppScore) : null,
        d ? 1 : 0,
        d ? count(d.buzzes) : 0, d ? count(d.correct) : 0, d ? count(d.wrong) : 0,
        d ? count(d.timeouts) : 0, d ? count(d.early) : 0,
        d ? Math.max(-10000, Math.min(10000, Math.trunc(Number(d.points)) || 0)) : 0,
        d ? count(d.buzzMsSum, 100000000) : 0, d ? count(d.buzzN) : 0,
        d ? cleanSubjects(d.subjects) : null
      );
      written++;
    }

    return json({ ok: true, written });
  }

  // Public standings.
  top(range) {
    const weekly = range === 'week';
    const since = weekly ? Date.now() - WEEK_MS : 0;

    const rows = this.sql.exec(
      `SELECT u.name        AS name,
              COUNT(r.id)   AS games,
              SUM(r.won)    AS wins,
              SUM(r.score)  AS points,
              MAX(r.score)  AS best,
              MAX(r.played_at) AS last_at
         FROM results r
         JOIN users u ON u.name_lc = r.name_lc
        WHERE r.played_at >= ?
        GROUP BY r.name_lc
        ORDER BY wins DESC, points DESC, games ASC
        LIMIT 50`,
      since
    ).toArray();

    return json({
      range: weekly ? 'week' : 'all',
      updated: Date.now(),
      standings: rows.map((r, i) => ({
        rank:   i + 1,
        name:   r.name,
        games:  Number(r.games)  || 0,
        wins:   Number(r.wins)   || 0,
        points: Number(r.points) || 0,
        best:   Number(r.best)   || 0,
      })),
    });
  }

  // The callsign's owner turns their profile page public or private.
  setPrivacy({ name: rawName, token, private: priv }) {
    const name = normalize(rawName);
    if (!name || !token) return json({ ok: false, error: 'Missing callsign.' }, 400);
    const user = this.row(`SELECT token FROM users WHERE name_lc = ?`, name.toLowerCase());
    if (!user || user.token !== token) {
      return json({ ok: false, error: "This browser doesn't own that callsign." }, 403);
    }
    this.sql.exec(`UPDATE users SET private = ? WHERE name_lc = ?`, priv ? 1 : 0, name.toLowerCase());
    return json({ ok: true, private: !!priv });
  }

  // Career stats for one callsign. Only game results are shared — never the
  // token. A private profile is shown only to the owner (who sends the token).
  profile(rawName, token) {
    const name = normalize(rawName);
    if (!name) return json({ found: false }, 404);
    const nameLc = name.toLowerCase();
    const user = this.row(`SELECT name, created_at, token, private FROM users WHERE name_lc = ?`, nameLc);
    if (!user) return json({ found: false }, 404);
    const isOwner = !!token && token === user.token;
    const isPrivate = !!user.private;
    if (isPrivate && !isOwner) return json({ found: true, private: true, name: user.name });

    const n = v => Number(v) || 0;
    const t = this.row(
      `SELECT COUNT(*) AS games, SUM(won) AS wins, SUM(score) AS team_points,
              MAX(score) AS best, MIN(played_at) AS first_at, MAX(played_at) AS last_at,
              SUM(detailed) AS dgames, SUM(buzzes) AS buzzes, SUM(correct) AS correct,
              SUM(wrong) AS wrong, SUM(timeouts) AS timeouts, SUM(early) AS early,
              SUM(pts) AS pts, SUM(buzz_ms_sum) AS buzz_ms_sum, SUM(buzz_n) AS buzz_n
         FROM results WHERE name_lc = ?`, nameLc) || {};

    // All-time rank, using the same order as the public leaderboard.
    const order = this.sql.exec(
      `SELECT name_lc FROM results GROUP BY name_lc
        ORDER BY SUM(won) DESC, SUM(score) DESC, COUNT(id) ASC`).toArray();
    const idx = order.findIndex(r => r.name_lc === nameLc);

    // Win streaks, oldest game first.
    let cur = 0, bestStreak = 0;
    for (const r of this.sql.exec(
      `SELECT won FROM results WHERE name_lc = ? ORDER BY played_at ASC, id ASC`, nameLc)) {
      cur = r.won ? cur + 1 : 0;
      if (cur > bestStreak) bestStreak = cur;
    }

    // Subjects, added up across every detailed game.
    const subjects = {};
    for (const r of this.sql.exec(
      `SELECT subjects FROM results WHERE name_lc = ? AND subjects IS NOT NULL`, nameLc)) {
      let s; try { s = JSON.parse(r.subjects); } catch { continue; }
      for (const [k, v] of Object.entries(s || {})) {
        const a = subjects[k] || (subjects[k] = { right: 0, missed: 0 });
        a.right += n(v.right); a.missed += n(v.missed);
      }
    }

    const levels = {};
    for (const r of this.sql.exec(
      `SELECT level, COUNT(*) AS games, SUM(won) AS wins FROM results
        WHERE name_lc = ? GROUP BY level`, nameLc)) {
      levels[r.level || 'unknown'] = { games: n(r.games), wins: n(r.wins) };
    }

    const week = this.row(
      `SELECT COUNT(*) AS games, SUM(won) AS wins FROM results
        WHERE name_lc = ? AND played_at >= ?`, nameLc, Date.now() - WEEK_MS) || {};

    const recent = this.sql.exec(
      `SELECT won, score, opp_score, rounds, level, played_at, detailed,
              correct, wrong, timeouts, early, pts, buzz_ms_sum, buzz_n
         FROM results WHERE name_lc = ? ORDER BY played_at DESC, id DESC LIMIT 20`, nameLc
    ).toArray().map(r => ({
      won: !!r.won, score: n(r.score),
      oppScore: r.opp_score == null ? null : n(r.opp_score),
      rounds: n(r.rounds), level: r.level || null, at: n(r.played_at),
      detailed: !!r.detailed, correct: n(r.correct), wrong: n(r.wrong),
      timeouts: n(r.timeouts), early: n(r.early), points: n(r.pts),
      avgBuzzSec: n(r.buzz_n) ? Math.round(n(r.buzz_ms_sum) / n(r.buzz_n) / 100) / 10 : null,
    }));

    const games = n(t.games);
    return json({
      found: true,
      name: user.name,
      private: isPrivate,
      isOwner,
      joined: n(user.created_at),
      firstGame: t.first_at == null ? null : n(t.first_at),
      lastGame:  t.last_at  == null ? null : n(t.last_at),
      rank: idx >= 0 ? idx + 1 : null,
      rankedPlayers: order.length,
      games, wins: n(t.wins), losses: games - n(t.wins),
      teamPoints: n(t.team_points), bestScore: n(t.best),
      currentStreak: cur, bestStreak,
      thisWeek: { games: n(week.games), wins: n(week.wins) },
      detailedGames: n(t.dgames),
      buzzes: n(t.buzzes), correct: n(t.correct), wrong: n(t.wrong),
      timeouts: n(t.timeouts), earlyMisses: n(t.early), points: n(t.pts),
      avgBuzzSec: n(t.buzz_n) ? Math.round(n(t.buzz_ms_sum) / n(t.buzz_n) / 100) / 10 : null,
      subjects, levels, recent,
    });
  }
}
