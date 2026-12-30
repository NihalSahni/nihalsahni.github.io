// ── SUBJECT MAP ───────────────────────────────────────────────────────────────
const BZ_SUBJECTS = {
  MS: { Math: MSMath, Physics: MSPhysics, Chemistry: MSChemistry, Biology: MSBiology, EarthSpace: MSEarthSpace, Energy: MSEnergy },
  HS: { Math: HSMath, Physics: HSPhysics, Chemistry: HSChemistry, Biology: HSBiology, EarthSpace: HSEarthSpace, Energy: HSEnergy },
};
const BZ_ALL_SUBJECTS = ["Math", "Physics", "Chemistry", "Biology", "EarthSpace", "Energy"];

// ── BOTS ──────────────────────────────────────────────────────────────────────
const MY_BOTS = [
  { id: 'alpha', name: 'ALPHA', icon: '◈', accuracy: 0.63, buzzRate: 0.11, team: 'my' },
  { id: 'beta',  name: 'BETA',  icon: '◉', accuracy: 0.55, buzzRate: 0.08, team: 'my' },
  { id: 'gamma', name: 'GAMMA', icon: '◊', accuracy: 0.70, buzzRate: 0.10, team: 'my' },
];
const EN_BOTS = [
  { id: 'delta',   name: 'DELTA',   icon: '▲', accuracy: 0.66, buzzRate: 0.12, team: 'en' },
  { id: 'epsilon', name: 'EPSILON', icon: '▼', accuracy: 0.52, buzzRate: 0.07, team: 'en' },
  { id: 'zeta',    name: 'ZETA',    icon: '■', accuracy: 0.74, buzzRate: 0.13, team: 'en' },
  { id: 'eta',     name: 'ETA',     icon: '●', accuracy: 0.59, buzzRate: 0.09, team: 'en' },
];

// ── DIFFICULTY ────────────────────────────────────────────────────────────────
let bzDifficulty = 'cadet';
const BZ_DIFF = {
  cadet:    { buzzMult: 0.45, accMult: 0.60 },
  standard: { buzzMult: 1.00, accMult: 1.00 },
  elite:    { buzzMult: 2.00, accMult: 1.20 },
};

function bzSetDifficulty(level) {
  bzDifficulty = level;
  ['cadet','standard','elite'].forEach(d => {
    const btn = $('diff-' + d);
    if (btn) btn.classList.toggle('selected', d === level);
  });
  beep(level === 'cadet' ? 440 : level === 'standard' ? 660 : 880, 60);
}

function bzEffective(bot) {
  const d = BZ_DIFF[bzDifficulty];
  return {
    buzzRate: Math.min(0.95, bot.buzzRate * d.buzzMult),
    accuracy: Math.min(0.98, bot.accuracy * d.accMult),
  };
}

// ── MATCH TYPE ────────────────────────────────────────────────────────────────
let bzMatchType = 'bot';   // 'bot' | 'h2h'
let bzActivePlayer = 1;    // 1 or 2, used in H2H mode

function bzSetMatchType(type) {
  bzMatchType = type;
  ['bot','h2h'].forEach(t => {
    const btn = $('mt-' + t);
    if (btn) btn.classList.toggle('selected', t === type);
  });
  const dp = $('DifficultyPanel');
  if (dp) dp.style.display = type === 'h2h' ? 'none' : '';
  beep(type === 'h2h' ? 660 : 440, 60);
  bzStatus();
}

// ── SETUP STATE ───────────────────────────────────────────────────────────────
let bzLevel = '';
const bzSubjectNames = new Set();
let bzSubjects = [];
let bzTotalRounds = 20;
let bzCurAnsTime = 5;
let bzAudioMode = true;

// ── GAME STATE ────────────────────────────────────────────────────────────────
let bzRound = 0;
let bzMyScore = 0;
let bzEnScore = 0;
const bzAsked = new Set();
// Every question asked this match, for the list at the end.
const bzLog = [];
// Your own result always wins: a teammate or opponent getting it afterwards
// doesn't hide the fact that you missed it.
function bzNote(tag, tone, mine) {
  const q = bzLog[bzLog.length - 1];
  if (!q || (q.mine && !mine)) return;
  Object.assign(q, { tag, tone, mine });
}
const bzStats = { buzzed: 0, correct: 0, wrong: 0, noAnswer: 0 };

let bzCurQ = '';
let bzCurSubj = null;
let bzCurSubjName = '';
let bzCurAnswer = '';
let bzCurType = '';
let bzPickedMC = '';

let bzMyLocked = false;
let bzEnLocked = false;
let bzInterrupted = false; // did the current buzz come while the question was being read?

// Phase: SETUP | READING | BUZZ_OPEN | PLAYER | BOT | RESULT | DONE
let bzPhase = 'SETUP';

// Timers
let bzBotTimers = [];
let bzBuzzWindowTimer = null;
let bzBuzzLeft = 7;
let bzAnsTimer5 = null;
let bzAnsLeft5 = 5;

const CIRC = 2 * Math.PI * 33; // ≈207.3

// ══ SETUP LOGIC ══════════════════════════════════════════════════════════════

function bzMS() {
  bzLevel = 'MS'; bzRebuild(); beep(660, 60);
  $('Cadet').classList.add('selected');
  $('Lieutenant').classList.remove('selected');
  bzStatus();
}
function bzHS() {
  bzLevel = 'HS'; bzRebuild(); beep(880, 60);
  $('Lieutenant').classList.add('selected');
  $('Cadet').classList.remove('selected');
  bzStatus();
}
function bzRebuild() {
  bzSubjects = [...bzSubjectNames]
    .map(n => ({ name: n, data: BZ_SUBJECTS[bzLevel]?.[n] }))
    .filter(s => s.data);
}
function bzSubject(name, cb) {
  if (name === 'Everything') {
    if (cb.checked) BZ_ALL_SUBJECTS.forEach(n => { bzSubjectNames.add(n); $(n).checked = true; });
    else            { bzSubjectNames.clear(); BZ_ALL_SUBJECTS.forEach(n => { $(n).checked = false; }); }
  } else {
    cb.checked ? bzSubjectNames.add(name) : bzSubjectNames.delete(name);
  }
  const lbl = cb.parentElement;
  lbl.classList.remove('flash'); void lbl.offsetWidth; lbl.classList.add('flash');
  beep(cb.checked ? 600 : 400, 50);
  if (bzLevel) bzRebuild();
  bzStatus();
}
function bzUpdateRounds() {
  bzTotalRounds = Number($('RoundSlider').value);
  $('RoundDisplay').textContent = bzTotalRounds + ' TOSS-UPS';
  bzSliderTrail();
  bzTopics?.paint();
}
function bzSetMode(val) {
  bzAudioMode = (val === 'audio');
  beep(bzAudioMode ? 660 : 440, 60);
}
function bzSliderTrail() {
  const s = $('RoundSlider');
  if (!s) return;
  const pct = (s.value - s.min) / (s.max - s.min) * 100;
  s.style.background = `linear-gradient(to right, var(--cyan) ${pct}%, var(--surface) ${pct}%)`;
}
// ── STUDY TOPICS ──
let bzTopics = null;
function bzInitTopics() {
  if (!$('topic-picker') || !window.SBTopics) return;
  bzTopics = SBTopics.picker({
    mount: $('topic-picker'),
    subjects: () => bzLevel ? bzSubjects.map(s => s.name) : [],
    items: n => SBTopics.bankItems(n, BZ_SUBJECTS[bzLevel][n]),
    ready: n => SBBank.ready(bzLevel, n),
    load: n => SBBank.load(bzLevel, n),
    need: () => bzTotalRounds,
    empty: 'Pick your level and at least one subject to choose topics.',
  });
}
function bzKeys(s) {
  return Object.keys(s.data).filter(k => !bzAsked.has(k) && (!bzTopics || bzTopics.allows(s.name, k, s.data[k])));
}
function bzStatus() {
  const el = $('bz-status');
  if (!el) return;
  bzTopics?.refresh();
  const ready = bzLevel && bzSubjectNames.size > 0;
  const lvText = bzLevel === 'MS' ? 'MIDDLE SCHOOL' : bzLevel === 'HS' ? 'HIGH SCHOOL' : null;
  const lvRow = lvText
    ? `<div class="status-row"><span class="status-check">✓</span><span class="status-item">${lvText}</span></div>`
    : `<div class="status-row"><span class="status-arrow">→</span><span class="status-needed">SELECT YOUR LEVEL</span></div>`;
  const sjRow = bzSubjectNames.size > 0
    ? `<div class="status-row"><span class="status-check">✓</span><span class="status-item">${[...bzSubjectNames].join(' · ')}</span></div>`
    : `<div class="status-row"><span class="status-arrow">→</span><span class="status-needed">PICK AT LEAST ONE SUBJECT</span></div>`;
  const dc = ready ? 'dot-ready' : 'dot-offline';
  const c  = ready ? 'var(--green)' : 'var(--orange)';
  const t  = ready ? 'SYSTEMS READY' : 'SYSTEMS OFFLINE';
  el.innerHTML = `${lvRow}${sjRow}<div class="status-row status-overall"><span class="${dc}"></span><span style="color:${c};text-shadow:0 0 8px ${c}">${t}</span></div>`;
}

// ══ GAME START ════════════════════════════════════════════════════════════════

let bzWaiting = false;
function bzStart() {
  if (!bzLevel || bzSubjectNames.size === 0) { beep(200, 200); return; }
  const names = bzSubjects.map(s => s.name);
  if (!SBBank.ready(bzLevel, names)) {
    if (bzWaiting) return;
    bzWaiting = true;
    const label = $('BzLaunch').innerHTML;
    $('BzLaunch').textContent = 'LOADING…';
    const done = () => { bzWaiting = false; $('BzLaunch').innerHTML = label; };
    SBBank.load(bzLevel, names).then(() => { done(); bzStart(); }, () => { done(); SBBank.failed(); });
    return;
  }
  // A narrow topic can hold fewer questions than the match length.
  bzTotalRounds = Math.min(bzTotalRounds, bzSubjects.reduce((n, s) => n + bzKeys(s).length, 0));
  ['ranks','SubjectContainer','TopicPanel','RoundCount','ModePanel','MatchTypePanel','DifficultyPanel','bz-status','BzLaunch']
    .forEach(id => $(id)?.remove());
  $('game-area').style.display = 'block';
  bzBuildTeams();
  bzCountdown(() => bzLoad());
}

function bzBuildTeams() {
  const mc = $('my-col'), ec = $('en-col');
  if (bzMatchType === 'h2h') {
    $('my-team-label').textContent = 'PLAYER 1';
    $('en-team-label').textContent = 'PLAYER 2';
    mc.innerHTML = '<div class="t-col-label friendly">⚡ PLAYER 1</div>' + memberHTML('p1', '⚡', 'PLAYER 1', false);
    ec.innerHTML = '<div class="t-col-label enemy" style="color:var(--green);">⚡ PLAYER 2</div>' + memberHTML('p2', '⚡', 'PLAYER 2', false);
  } else {
    mc.innerHTML += memberHTML('you', '⚡', 'YOU', true);
    MY_BOTS.forEach(b => { mc.innerHTML += memberHTML(b.id, b.icon, b.name, false); });
    EN_BOTS.forEach(b => { ec.innerHTML += memberHTML(b.id, b.icon, b.name, false); });
  }
}
function memberHTML(id, icon, name, isYou) {
  return `<div class="member" id="m-${id}">
    <span class="m-icon">${icon}</span>
    <span class="m-name${isYou ? ' you-label' : ''}">${name}</span>
    <span class="m-status" id="ms-${id}"></span>
  </div>`;
}

// ══ COUNTDOWN ════════════════════════════════════════════════════════════════

function bzCountdown(cb) {
  $('BuzzBtn').disabled = true;
  $('h2h-buttons').style.display = 'none';
  $('q-subject').textContent = '';
  let n = 3;
  $('q-text').innerHTML = `<div class="countdown" role="status" aria-live="polite">${n}</div>`;
  beep(440, 120);
  const iv = setInterval(() => {
    n--;
    if (n > 0) {
      $('q-text').innerHTML = `<div class="countdown" role="status" aria-live="polite">${n}</div>`;
      beep(440, 120);
    } else {
      clearInterval(iv);
      $('q-text').innerHTML = `<div class="countdown" role="status" aria-live="polite" style="color:var(--green);text-shadow:0 0 40px var(--green)">GO</div>`;
      beep(880, 200);
      setTimeout(cb, 600);
    }
  }, 800);
}

// ══ LOAD QUESTION ═════════════════════════════════════════════════════════════

function bzLoad() {
  bzRound++;
  if (bzRound > bzTotalRounds) { bzGameOver(); return; }

  bzMyLocked = false;
  bzEnLocked = false;
  bzPickedMC = '';
  bzPhase = 'READING';

  const allMembers = bzMatchType === 'h2h'
    ? ['p1','p2']
    : ['you', ...MY_BOTS.map(b => b.id), ...EN_BOTS.map(b => b.id)];
  allMembers.forEach(id => bzMember(id, 'idle'));

  $('round-result').textContent = '';
  $('round-result').className = '';
  $('NextBtn').style.display = 'none';
  $('opp-chance-banner').style.display = 'none';
  $('locked-banner').style.display = 'none';
  $('timer-wrap').style.display = 'none';
  bzHideAnswer();
  bzHideBot();

  // Show correct buzz controls for this mode
  if (bzMatchType === 'h2h') {
    $('BuzzBtn').style.display = 'none';
    $('h2h-buttons').style.display = 'flex';
    $('BuzzBtn1').disabled = false;
    $('BuzzBtn2').disabled = false;
  } else {
    $('BuzzBtn').style.display = '';
    $('BuzzBtn').disabled = false;
  }

  $('round-info').textContent = `TOSS-UP ${bzRound} / ${bzTotalRounds}`;

  const avail = bzSubjects
    .map(s => ({ ...s, keys: bzKeys(s) }))
    .filter(s => s.keys.length > 0);
  if (!avail.length) { bzGameOver(); return; }

  const pick = avail[rnd(avail.length)];
  bzCurSubjName = pick.name;
  bzCurSubj     = pick.data;
  const key     = pick.keys[rnd(pick.keys.length)];
  bzAsked.add(key);
  bzCurQ      = key;
  bzCurAnswer = pick.data[key];
  bzCurType   = key.includes('W)') ? 'MC' : 'OE';
  bzLog.push({ level: bzLevel, subject: bzCurSubjName, question: key, answer: bzCurAnswer, tag: 'NOBODY GOT IT', tone: 'none' });

  $('q-subject').textContent = `[ ${bzCurSubjName.toUpperCase()} · ${bzCurType === 'MC' ? 'MULTIPLE CHOICE' : 'OPEN ENDED'} ]`;

  const readMs = bzAudioMode ? bzEstimateSpeechMs(bzCurQ) : bzReadingSecs(bzCurQ) * 1000;

  if (bzMatchType !== 'h2h') bzScheduleBots([...MY_BOTS, ...EN_BOTS], readMs);
  bzDisplayQuestion();
}

// ── Question display (audio or text) ─────────────────────────────────────────

function bzDisplayQuestion() {
  if (bzAudioMode) {
    $('q-text').innerHTML = '<span class="audio-listen">◈ &nbsp; LISTENING &nbsp; — &nbsp; BUZZ TO INTERRUPT</span>';
    bzSpeak(bzCurQ, () => {
      if (bzPhase !== 'READING') return;
      bzOpenBuzzWindow();
    });
  } else {
    bzRevealQuestion();
    bzStartReadTimer(bzReadingSecs(bzCurQ));
  }
}

// Seconds to read a question before the 7-second buzz window. Same formula as
// the Online Arena, so both modes feel the same.
function bzReadingSecs(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.min(15, Math.max(3, Math.ceil(words * 0.25)));
}

// Reading countdown on the timer ring. Shares bzBuzzWindowTimer, so anything
// that stops the buzz window (a buzz, quitting) stops this too.
function bzStartReadTimer(total) {
  bzStopBuzzWindow();
  let left = total;
  const arc = $('ring-arc');
  arc.style.strokeDasharray = `${CIRC} ${CIRC}`;
  arc.className = 'ring-arc reading';
  $('timer-num').textContent = total;
  $('timer-label').textContent = 'READING';
  $('timer-wrap').style.display = 'block';

  bzBuzzWindowTimer = setInterval(() => {
    left -= 0.1;
    arc.style.strokeDasharray = `${Math.max(0, left / total) * CIRC} ${CIRC}`;
    $('timer-num').textContent = Math.ceil(left);
    if (left <= 0) {
      bzStopBuzzWindow();
      if (bzPhase === 'READING') bzOpenBuzzWindow();
    }
  }, 100);
}

function bzRevealQuestion() {
  const el = $('q-text');
  if (bzCurType === 'MC') {
    const wIdx = bzCurQ.indexOf('W) ');
    const stem = wIdx !== -1 ? bzCurQ.slice(0, wIdx).trim() : bzCurQ;
    const opts = wIdx !== -1
      ? `<div class="q-opts">${['W','X','Y','Z'].map(l =>
          `<div class="q-opt"><span class="q-opt-letter">${l})</span> ${bzOptText(bzCurQ, l)}</div>`
        ).join('')}</div>`
      : '';
    el.innerHTML = `<span>${stem}</span>${opts}`;
  } else {
    el.textContent = bzCurQ;
  }
}

// ── Speech synthesis ──────────────────────────────────────────────────────────

function bzSpeak(text, onDone) {
  if (!window.speechSynthesis) { onDone?.(); return; }
  window.speechSynthesis.cancel();
  let readable = text;
  if (text.includes('W) ')) {
    const wIdx = text.indexOf('W) ');
    const stem = text.slice(0, wIdx).trim();
    const opts = ['W','X','Y','Z'].map(l => `${l}: ${bzOptText(text, l)}`).join('. ');
    readable = stem + '. ' + opts;
  }
  const utt = new SpeechSynthesisUtterance(readable);
  utt.rate = 0.92;
  utt.pitch = 1;
  if (onDone) utt.onend = onDone;
  window.speechSynthesis.speak(utt);
}

function bzStopSpeech() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function bzEstimateSpeechMs(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(3000, words * 310);
}

// ══ BOT SCHEDULING ════════════════════════════════════════════════════════════

function bzScheduleBots(bots, readMs) {
  bots.forEach(bot => {
    if (Math.random() > bzEffective(bot).buzzRate) return;
    const minAt = readMs * 0.85;
    const maxAt = readMs + 3500;
    const at = minAt + Math.random() * (maxAt - minAt);
    const t = setTimeout(() => {
      if (bzPhase !== 'READING' && bzPhase !== 'BUZZ_OPEN') return;
      if (bot.team === 'my' && bzMyLocked) return;
      if (bot.team === 'en' && bzEnLocked) return;
      bzBotBuzz(bot);
    }, at);
    bzBotTimers.push(t);
  });
}

function bzCancelTimers() {
  bzBotTimers.forEach(clearTimeout);
  bzBotTimers = [];
}

// ══ 7-SECOND BUZZ WINDOW ═════════════════════════════════════════════════════

function bzOpenBuzzWindow() {
  if (bzPhase === 'BOT' || bzPhase === 'PLAYER' || bzPhase === 'RESULT' || bzPhase === 'DONE') return;
  bzPhase = 'BUZZ_OPEN';
  bzBuzzLeft = 7;

  const arc = $('ring-arc');
  arc.style.strokeDasharray = `${CIRC} ${CIRC}`;
  arc.className = 'ring-arc';
  $('timer-num').textContent = '7';
  $('timer-label').textContent = 'BUZZ';
  $('timer-wrap').style.display = 'block';

  bzBuzzWindowTimer = setInterval(() => {
    bzBuzzLeft -= 0.1;
    const frac = Math.max(0, bzBuzzLeft / 7);
    arc.style.strokeDasharray = `${frac * CIRC} ${CIRC}`;
    $('timer-num').textContent = Math.ceil(bzBuzzLeft);
    if (bzBuzzLeft <= 2)      arc.className = 'ring-arc danger';
    else if (bzBuzzLeft <= 4) arc.className = 'ring-arc warn';
    if (bzBuzzLeft <= 0) {
      bzStopBuzzWindow();
      bzCancelTimers();
      bzResult('TIME EXPIRED — QUESTION DEAD', 'neutral');
      bzStats.noAnswer++;
      bzAfterResult();
    }
  }, 100);
}

function bzStopBuzzWindow() {
  if (bzBuzzWindowTimer) { clearInterval(bzBuzzWindowTimer); bzBuzzWindowTimer = null; }
  $('timer-wrap').style.display = 'none';
}

// ══ BOT BUZZES IN ════════════════════════════════════════════════════════════

function bzBotBuzz(bot) {
  if (bzPhase !== 'READING' && bzPhase !== 'BUZZ_OPEN') return;
  if (bot.team === 'my' && bzMyLocked) return;
  if (bot.team === 'en' && bzEnLocked) return;

  bzInterrupted = bzPhase === 'READING';
  bzPhase = 'BOT';
  bzCancelTimers();
  bzStopBuzzWindow();
  bzStopAnsTimer();
  bzStopSpeech();
  bzHideAnswer();

  if (!bzAudioMode) bzRevealQuestion();

  $('BuzzBtn').disabled = true;
  $('BuzzBtn').style.display = 'none';
  bzMember(bot.id, 'buzzing');
  beep(660, 80);

  const ov = $('bot-overlay');
  $('bot-icon').textContent = bot.icon;
  $('bot-name').textContent = bot.name + ' IS ANSWERING...';
  $('bot-msg').textContent = '...';
  ov.style.display = 'flex';
  ov.style.borderColor = 'var(--orange)';
  ov.style.boxShadow = '';
  $('bot-icon').style.textShadow = '';

  const thinkMs = 2500 + Math.random() * 4500;
  setTimeout(() => {
    const correct = Math.random() < bzEffective(bot).accuracy;
    bzBotAnswer(bot, correct);
  }, thinkMs);
}

function bzBotAnswer(bot, correct) {
  bzMember(bot.id, correct ? 'ok' : 'fail');
  $('bot-name').textContent = bot.name;

  if (correct) {
    if (bot.team === 'my') bzMyScore += 4;
    else                   bzEnScore += 4;
    bzNote(`${bot.name} GOT IT`, 'none');
    $('bot-msg').textContent = '✓ CORRECT  +4';
    $('bot-overlay').style.borderColor = 'var(--green)';
    $('bot-overlay').style.boxShadow   = '';
    $('bot-icon').style.textShadow     = '0 0 20px var(--green)';
    beep(880, 130);
    bzUpdateScores();
    bzPhase = 'RESULT';
    setTimeout(() => { bzHideBot(); bzAfterResult(); }, 2000);
  } else {
    $('bot-msg').textContent = '✗ INCORRECT' + bzMiss(bot.team);
    $('bot-overlay').style.borderColor = 'var(--magenta)';
    $('bot-overlay').style.boxShadow   = '';
    $('bot-icon').style.textShadow     = '0 0 20px var(--magenta)';
    beep(220, 220);
    bzUpdateScores();
    bzPhase = 'RESULT';
    setTimeout(() => {
      bzHideBot();
      if (bzMyLocked && bzEnLocked) bzQuestionDead('BOTH TEAMS INCORRECT — TOSS-UP DEAD');
      else bzOppChance(bot.team === 'my' ? 'en' : 'my');
    }, 2000);
  }
}

// ══ OPPONENT CHANCE ══════════════════════════════════════════════════════════

function bzOppChance(whichGetsChance) {
  // Per NSB rules, a toss-up must be re-read in full before the other
  // side may answer, since buzzing in early may have cut off the reading.
  bzPhase = 'READING';
  const bn = $('opp-chance-banner');
  bn.style.display = 'block';

  if (bzMatchType === 'h2h') {
    if (whichGetsChance === 'my') {
      bn.textContent = '⚡ PLAYER 2 WRONG — RE-READING FOR PLAYER 1...';
      bn.style.borderColor = 'var(--cyan)';
      bn.style.color = 'var(--cyan)';
      bn.style.textShadow = '';
    } else {
      bn.textContent = '⚡ PLAYER 1 WRONG — RE-READING FOR PLAYER 2...';
      bn.style.borderColor = 'var(--green)';
      bn.style.color = 'var(--green)';
      bn.style.textShadow = '';
    }
    $('locked-banner').style.display = 'none';
    $('h2h-buttons').style.display = 'flex';
    $('BuzzBtn1').disabled = (whichGetsChance !== 'my');
    $('BuzzBtn2').disabled = (whichGetsChance !== 'en');
  } else {
    const readMs = bzAudioMode ? bzEstimateSpeechMs(bzCurQ) : bzReadingSecs(bzCurQ) * 1000;
    if (whichGetsChance === 'my') {
      bn.textContent = '⚡ OPPONENT WRONG — RE-READING FOR YOUR TEAM...';
      bn.style.borderColor = 'var(--green)';
      bn.style.color = 'var(--green)';
      bn.style.textShadow = '';
      $('BuzzBtn').style.display = '';
      $('BuzzBtn').disabled = false;
      $('locked-banner').style.display = 'none';
      bzScheduleBots(MY_BOTS, readMs);
    } else {
      bn.textContent = '⊘ YOUR TEAM ANSWERED WRONG — RE-READING FOR OPPONENT...';
      bn.style.borderColor = 'var(--orange)';
      bn.style.color = 'var(--orange)';
      bn.style.textShadow = '';
      $('BuzzBtn').style.display = 'none';
      $('locked-banner').style.display = 'block';
      bzScheduleBots(EN_BOTS, readMs);
    }
  }

  bzDisplayQuestion();
}

// ══ PLAYER BUZZES IN ═════════════════════════════════════════════════════════

function bzPlayerBuzz(player) {
  player = player || 1;
  if (bzPhase !== 'READING' && bzPhase !== 'BUZZ_OPEN') return;
  if (player === 1 && bzMyLocked) return;
  if (player === 2 && bzEnLocked) return;

  bzActivePlayer = player;
  bzInterrupted = bzPhase === 'READING';
  bzPhase = 'PLAYER';
  bzCancelTimers();
  bzStopBuzzWindow();
  bzStopSpeech();

  if (!bzAudioMode) {
    bzRevealQuestion();
    $('q-text').style.visibility = 'hidden';
  }

  beep(880, 110);

  const memberId = bzMatchType === 'h2h' ? (player === 1 ? 'p1' : 'p2') : 'you';
  bzMember(memberId, 'buzzing');

  if (bzMatchType === 'h2h') {
    $('h2h-buttons').style.display = 'none';
  } else {
    $('BuzzBtn').style.display = 'none';
  }
  $('opp-chance-banner').style.display = 'none';
  $('locked-banner').style.display = 'none';

  bzShowAnswerPanel(player);
  bzStartAnsTimer();
}

function bzShowAnswerPanel(player) {
  player = player || 1;
  const panel = $('answer-panel');
  panel.style.display = 'flex';
  const mc = $('mc-panel'), oe = $('oe-panel');

  // Player label for H2H
  const lbl = $('ans-player-label');
  if (lbl) {
    if (bzMatchType === 'h2h') {
      lbl.style.display = 'block';
      lbl.textContent = `PLAYER ${player} ANSWERING`;
      lbl.style.color = player === 1 ? 'var(--cyan)' : 'var(--green)';
      lbl.style.textShadow = player === 1 ? '0 0 8px var(--cyan)' : '0 0 8px var(--green)';
    } else {
      lbl.style.display = 'none';
    }
  }

  if (bzCurType === 'MC') {
    mc.style.display = 'flex';
    oe.style.display = 'none';
    bzPickedMC = '';
    ['W','X','Y','Z'].forEach(l => {
      const btn = mc.querySelector(`[data-l="${l}"]`);
      btn.textContent = `${l})`;
      btn.classList.remove('sel');
    });
  } else {
    mc.style.display = 'none';
    oe.style.display = 'block';
    const inp = $('BuzzerOE');
    inp.value = '';
    setTimeout(() => inp.focus(), 40);
  }

  bzCurAnsTime = bzCurType === 'MC'
    ? 5
    : 5 + Math.ceil(bzCurAnswer.length / 2);
  bzAnsLeft5 = bzCurAnsTime;
  $('ans-countdown').textContent = bzCurAnsTime;
  $('ans-countdown').className = 'ans-cd';
  $('ConfirmBtn').style.display = bzCurType === 'OE' ? 'inline-block' : 'none';
}
function bzHideAnswer() { $('answer-panel').style.display = 'none'; }

function bzHideBot() {
  const ov = $('bot-overlay');
  ov.style.display = 'none';
  ov.style.borderColor = 'var(--orange)';
  ov.style.boxShadow = '';
  $('bot-icon').style.textShadow = '';
  // Only re-show single buzz button in bot mode
  if (bzMatchType !== 'h2h') $('BuzzBtn').style.display = '';
}

function bzPickMC(btn, letter) {
  if (bzPhase !== 'PLAYER') return;
  document.querySelectorAll('.mc-buzz-btn').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
  bzPickedMC = letter;
  beep(600, 40);
  setTimeout(bzConfirm, 220);
}

// ══ 5-SECOND ANSWER TIMER ════════════════════════════════════════════════════

function bzStartAnsTimer() {
  bzAnsTimer5 = setInterval(() => {
    bzAnsLeft5 -= 0.1;
    const cd = $('ans-countdown');
    cd.textContent = Math.ceil(bzAnsLeft5);
    if (bzAnsLeft5 <= 1)                          cd.className = 'ans-cd danger';
    else if (bzAnsLeft5 <= bzCurAnsTime * 0.4)    cd.className = 'ans-cd warn';
    if (bzAnsLeft5 <= 0) { bzStopAnsTimer(); bzTimeout(); }
  }, 100);
}
function bzStopAnsTimer() {
  if (bzAnsTimer5) { clearInterval(bzAnsTimer5); bzAnsTimer5 = null; }
}
function bzTimeout() {
  bzHideAnswer();
  if (!bzAudioMode) $('q-text').style.visibility = '';
  const memberId = bzMatchType === 'h2h' ? (bzActivePlayer === 1 ? 'p1' : 'p2') : 'you';
  bzMember(memberId, 'idle');
  bzNote(bzMatchType === 'h2h' ? `P${bzActivePlayer} MISSED IT` : 'YOU MISSED IT', 'bad', true);

  if (bzMatchType === 'h2h') {
    // In H2H, timing out = wrong answer: opponent gets a chance
    const note = bzMiss(bzActivePlayer === 1 ? 'my' : 'en');
    bzStats.wrong++;
    beep(220, 220);
    bzUpdateScores();
    bzResult('TIME EXPIRED' + note, 'incorrect');
    setTimeout(() => {
      if (bzMyLocked && bzEnLocked) {
        bzQuestionDead('BOTH TEAMS INCORRECT — TOSS-UP DEAD');
      } else {
        bzResult('', '');
        bzOppChance(bzActivePlayer === 1 ? 'en' : 'my');
      }
    }, 2200);
  } else {
    const note = bzMiss('my');
    bzUpdateScores();
    bzResult('TIME EXPIRED — NO ANSWER' + note, 'neutral');
    bzStats.noAnswer++;
    bzAfterResult();
  }
}

// ══ PLAYER SUBMITS ANSWER ════════════════════════════════════════════════════

function bzConfirm() {
  if (bzPhase !== 'PLAYER') return;
  bzStopAnsTimer();
  bzHideAnswer();
  if (!bzAudioMode) $('q-text').style.visibility = '';

  let ans = '';
  if (bzCurType === 'MC') {
    if (!bzPickedMC) { bzTimeout(); return; }
    ans = bzOptText(bzCurQ, bzPickedMC);
  } else {
    ans = $('BuzzerOE').value.trim();
    if (!ans) { bzTimeout(); return; }
  }

  bzStats.buzzed++;
  const ok = SBGrade.check({ type: bzCurType, given: ans, answer: bzCurAnswer, question: bzCurQ });
  const memberId = bzMatchType === 'h2h' ? (bzActivePlayer === 1 ? 'p1' : 'p2') : 'you';
  bzMember(memberId, ok ? 'ok' : 'fail');

  const isP2 = bzMatchType === 'h2h' && bzActivePlayer === 2;
  bzNote((bzMatchType === 'h2h' ? `P${bzActivePlayer}` : 'YOU') + (ok ? ' GOT IT' : ' MISSED IT'), ok ? 'good' : 'bad', true);

  if (ok) {
    if (isP2) bzEnScore += 4; else bzMyScore += 4;
    bzStats.correct++;
    beep(880, 130);
    bzUpdateScores();
    bzResult(`✓ CORRECT! +4  ·  ${bzCurAnswer}`, 'correct');
    bzAfterResult();
  } else {
    const note = bzMiss(isP2 ? 'en' : 'my');
    bzStats.wrong++;
    beep(220, 220);
    bzUpdateScores();
    bzResult(`✗ WRONG${note}  ·  Correct: ${bzCurAnswer}`, 'incorrect');
    setTimeout(() => {
      if (bzMyLocked && bzEnLocked) {
        bzQuestionDead('BOTH TEAMS INCORRECT — TOSS-UP DEAD');
      } else {
        bzResult('', '');
        bzOppChance(isP2 ? 'my' : 'en');
      }
    }, 2200);
  }
}

// ══ MISSED TOSS-UP ═══════════════════════════════════════════════════════════

// A wrong answer (or no answer) never costs points. Missing on an interrupt —
// buzzing while the question was still being read — gives the other team 4,
// unless they've already had their go. Locks out the team that missed and
// returns a note for the result line ('' when no points were given).
function bzMiss(team) {
  const other = team === 'my' ? 'en' : 'my';
  const award = bzInterrupted && !(other === 'my' ? bzMyLocked : bzEnLocked);
  if (award) { if (other === 'my') bzMyScore += 4; else bzEnScore += 4; }
  if (team === 'my') bzMyLocked = true; else bzEnLocked = true;
  if (!award) return '';
  const names = bzMatchType === 'h2h'
    ? { my: 'PLAYER 1', en: 'PLAYER 2' }
    : { my: 'YOUR TEAM', en: 'OPPONENTS' };
  return `  ·  INTERRUPT — ${names[other]} +4`;
}

// ══ RESULT / FLOW ════════════════════════════════════════════════════════════

function bzResult(msg, cls) {
  $('round-result').textContent = msg;
  $('round-result').className = cls;
}
function bzQuestionDead(msg) {
  $('opp-chance-banner').style.display = 'none';
  $('locked-banner').style.display = 'none';
  bzResult(msg, 'neutral');
  bzAfterResult();
}
function bzAfterResult() {
  bzPhase = 'RESULT';
  bzUpdateScores();
  $('NextBtn').style.display = 'inline-block';
  if (bzMatchType === 'h2h') {
    $('h2h-buttons').style.display = 'none';
  } else {
    $('BuzzBtn').style.display = 'none';
  }
}
function bzNext() {
  bzCancelTimers();
  bzStopBuzzWindow();
  bzStopAnsTimer();
  bzStopSpeech();
  bzLoad();
}
function bzUpdateScores() {
  $('my-score').textContent = bzMyScore;
  $('en-score').textContent = bzEnScore;
  const p1lbl = bzMatchType === 'h2h' ? 'P1' : 'MY TEAM';
  const p2lbl = bzMatchType === 'h2h' ? 'P2' : 'OPP';
  $('round-info').textContent = `TOSS-UP ${bzRound} / ${bzTotalRounds}  ·  ${p1lbl} ${bzMyScore}  ·  ${p2lbl} ${bzEnScore}`;
}

// ══ MEMBER ROW STATE ═════════════════════════════════════════════════════════

function bzMember(id, state) {
  const el = $(`m-${id}`);
  if (!el) return;
  el.className = 'member' + (state !== 'idle' ? ` ${state}` : '');
  const st = $(`ms-${id}`);
  if (!st) return;
  st.textContent = { buzzing: '● BUZZED', ok: '✓ CORRECT', fail: '✗ WRONG', idle: '' }[state] ?? '';
}

// ══ GAME OVER ════════════════════════════════════════════════════════════════

function bzUpdateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  let s; try { s = JSON.parse(localStorage.getItem('sb_streak') || '{}'); } catch(e) { s = {}; }
  if (s.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  s.count = s.lastDate === yesterday ? (s.count || 0) + 1 : 1;
  s.lastDate = today;
  s.best = Math.max(s.best || 0, s.count);
  localStorage.setItem('sb_streak', JSON.stringify(s));
}

function bzSaveStats() {
  bzUpdateStreak();
  const won = bzMyScore > bzEnScore, tied = bzMyScore === bzEnScore;
  let s; try { s = JSON.parse(localStorage.getItem('sb_buzzer_stats') || '{}'); } catch(e) { s = {}; }
  s.sessions = (s.sessions || 0) + 1;
  s.wins     = (s.wins    || 0) + (won  ? 1 : 0);
  s.losses   = (s.losses  || 0) + (!won && !tied ? 1 : 0);
  s.draws    = (s.draws   || 0) + (tied ? 1 : 0);
  s.buzzed   = (s.buzzed  || 0) + bzStats.buzzed;
  s.correct  = (s.correct || 0) + bzStats.correct;
  s.wrong    = (s.wrong   || 0) + bzStats.wrong;
  const date = new Date().toLocaleDateString('en-US', {month:'short', day:'numeric'});
  const history = s.history || [];
  const acc = bzStats.buzzed ? Math.round(bzStats.correct / bzStats.buzzed * 100) : 0;
  history.push({ date, won: won ? 1 : tied ? 0.5 : 0, myScore: bzMyScore, enScore: bzEnScore, acc });
  if (history.length > 20) history.splice(0, history.length - 20);
  s.history = history;
  localStorage.setItem('sb_buzzer_stats', JSON.stringify(s));
}

function bzGameOver() {
  bzSaveStats();
  bzPhase = 'DONE';
  bzCancelTimers();
  bzStopBuzzWindow();
  bzStopAnsTimer();
  bzStopSpeech();
  ['BuzzBtn','NextBtn'].forEach(id => $(id).style.display = 'none');
  $('h2h-buttons').style.display = 'none';
  ['teams-panel','question-area','buzz-zone','round-result','opp-chance-banner','locked-banner']
    .forEach(id => $(id).style.display = 'none');

  const won  = bzMyScore > bzEnScore;
  const tied = bzMyScore === bzEnScore;
  const label = tied ? 'DRAW' : won ? 'VICTORY' : 'DEFEAT';
  const col   = tied ? 'var(--cyan)' : won ? 'var(--green)' : 'var(--magenta)';
  const acc   = bzStats.buzzed ? Math.round(bzStats.correct / bzStats.buzzed * 100) : 0;

  const p1Label = bzMatchType === 'h2h' ? 'PLAYER 1' : 'YOUR TEAM';
  const p2Label = bzMatchType === 'h2h' ? 'PLAYER 2' : 'OPPONENTS';
  const resultLabel = bzMatchType === 'h2h'
    ? (tied ? 'DRAW' : bzMyScore > bzEnScore ? 'PLAYER 1 WINS' : 'PLAYER 2 WINS')
    : label;
  const resultCol = tied ? 'var(--cyan)' : bzMyScore > bzEnScore ? 'var(--green)' : 'var(--magenta)';

  const statsLine = bzMatchType === 'h2h'
    ? `Rounds played: ${bzRound - 1} / ${bzTotalRounds}`
    : `Personal buzzes: ${bzStats.buzzed} &nbsp;·&nbsp; Correct: ${bzStats.correct} &nbsp;·&nbsp; Wrong: ${bzStats.wrong} &nbsp;·&nbsp; Accuracy: ${acc}%<br>Unanswered toss-ups: ${bzStats.noAnswer} &nbsp;·&nbsp; Rounds played: ${bzRound - 1} / ${bzTotalRounds}`;

  $('game-over').innerHTML = `
    <div class="go-result-txt" style="color:${resultCol};text-shadow:0 0 30px ${resultCol}">${resultLabel}</div>
    <div class="go-scores">
      <div class="go-score-block">
        <div class="go-score-lbl">${p1Label}</div>
        <div class="go-score-num" style="color:var(--cyan);text-shadow:0 0 25px var(--cyan)">${bzMyScore}</div>
      </div>
      <div style="color:var(--muted);font-size:1.5rem">VS</div>
      <div class="go-score-block">
        <div class="go-score-lbl">${p2Label}</div>
        <div class="go-score-num" style="color:var(--magenta);text-shadow:0 0 25px var(--magenta)">${bzEnScore}</div>
      </div>
    </div>
    <div class="go-stats">${statsLine}</div>
    <button onclick="location.reload()" style="margin-top:2rem;font-size:1rem;padding:0.7rem 2.5rem;border-color:var(--cyan);color:var(--cyan);">
      ↺ PLAY AGAIN
    </button>`;
  if (window.SBExplain) $('game-over').appendChild(SBExplain.recap(bzLog));
  $('game-over').style.display = 'block';
  beep(bzMyScore >= bzEnScore ? 880 : 220, 450);
}

// ══ UTILITIES ════════════════════════════════════════════════════════════════

function $(id) { return document.getElementById(id); }
function rnd(n) { return Math.floor(Math.random() * n); }

function bzOptText(q, letter) {
  const order = ['W','X','Y','Z'];
  const idx = order.indexOf(letter);
  const start = q.indexOf(letter + ') ') + 3;
  const next  = order[idx + 1];
  const end   = next ? q.indexOf(next + ') ') : q.length;
  return q.slice(start, end).trim();
}

// ══ STARFIELD ════════════════════════════════════════════════════════════════


// ══ BEEP ═════════════════════════════════════════════════════════════════════

function beep(freq=880, dur=80) {
  if (window.SBSettings && !window.SBSettings.get('sound')) return;
  try {
    const AC = window.AudioContext || /** @type {any} */(window).webkitAudioContext;
    const ac = new AC();
    const o = ac.createOscillator(), g = ac.createGain();
    o.connect(g); g.connect(ac.destination);
    o.frequency.value=freq; o.type='sine';
    g.gain.setValueAtTime(0.12,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+dur/1000);
    o.start(ac.currentTime); o.stop(ac.currentTime+dur/1000);
  } catch(e){}
}

function typeText(el, text, speed=50) {
  el.innerHTML=''; let i=0;
  const iv=setInterval(()=>{
    el.innerHTML=text.slice(0,i)+'<span class="blink-cursor">|</span>';
    i++; if(i>text.length) clearInterval(iv);
  },speed);
}

// ══ INIT ═════════════════════════════════════════════════════════════════════

window.addEventListener('DOMContentLoaded', () => {
  typeText($('Title'), 'BUZZER TRAINER');
  bzSliderTrail();
  bzInitTopics();
  bzStatus();

  // Apply practice defaults from Settings (level + subjects)
  if (window.SBSettings) {
    const ds = window.SBSettings.all();
    if (ds.defaultLevel === 'MS') bzMS();
    else if (ds.defaultLevel === 'HS') bzHS();
    if (ds.defaultSubjects && ds.defaultSubjects.length) {
      ds.defaultSubjects.forEach(subj => {
        const cb = $(subj);
        if (cb) { cb.checked = true; bzSubject(subj, cb); }
      });
    }
  }

  let buzzBtnDown = false;
  const buzzBtn = $('BuzzBtn');
  buzzBtn.addEventListener('pointerdown', () => { buzzBtnDown = true; });
  buzzBtn.addEventListener('pointerleave', () => { buzzBtnDown = false; });
  buzzBtn.addEventListener('click', () => { if (buzzBtnDown) { buzzBtnDown = false; bzPlayerBuzz(1); } });

  // H2H buzz buttons
  let b1down = false, b2down = false;
  const b1 = $('BuzzBtn1'), b2 = $('BuzzBtn2');
  b1.addEventListener('pointerdown', () => { b1down = true; });
  b1.addEventListener('pointerleave', () => { b1down = false; });
  b1.addEventListener('click', () => { if (b1down) { b1down = false; bzPlayerBuzz(1); } });
  b2.addEventListener('pointerdown', () => { b2down = true; });
  b2.addEventListener('pointerleave', () => { b2down = false; });
  b2.addEventListener('click', () => { if (b2down) { b2down = false; bzPlayerBuzz(2); } });

  document.addEventListener('keydown', e => {
    if ((bzPhase === 'READING' || bzPhase === 'BUZZ_OPEN') && e.code === 'Space') {
      e.preventDefault();
      bzPlayerBuzz(1);
      return;
    }
    // H2H: Player 2 buzzes with Enter
    if (bzMatchType === 'h2h' && (bzPhase === 'READING' || bzPhase === 'BUZZ_OPEN') && e.code === 'Enter') {
      e.preventDefault();
      bzPlayerBuzz(2);
      return;
    }
    if (bzPhase === 'PLAYER') {
      if (bzCurType === 'MC') {
        const map = {w:0,x:1,y:2,z:3};
        const idx = map[e.key.toLowerCase()];
        if (idx !== undefined) {
          e.preventDefault();
          const btns = document.querySelectorAll('.mc-buzz-btn');
          btns.forEach((b,i) => b.classList.toggle('sel', i===idx));
          bzPickedMC = ['W','X','Y','Z'][idx];
          beep(600, 40);
          setTimeout(bzConfirm, 220);
        }
      }
      if (bzCurType === 'OE' && e.key === 'Enter') { e.preventDefault(); bzConfirm(); }
    }
    if (bzPhase === 'RESULT' && e.key === 'Enter') {
      e.preventDefault(); bzNext();
    }
  });
});
