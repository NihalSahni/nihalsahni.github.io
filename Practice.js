const subjectMap = {
  MS: {
    Math: MSMath,
    Physics: MSPhysics,
    Chemistry: MSChemistry,
    Biology: MSBiology,
    EarthSpace: MSEarthSpace,
    Energy: MSEnergy,
  },
  HS: {
    Math: HSMath,
    Physics: HSPhysics,
    Chemistry: HSChemistry,
    Biology: HSBiology,
    EarthSpace: HSEarthSpace,
    Energy: HSEnergy,
  },
};

const allSubjectNames = ["Math", "Physics", "Chemistry", "Biology", "EarthSpace", "Energy"];

let level = "";
let currentQuestion = "";
let currentSubject = null;
let currentSubjectName = "";
let currentAnswer = "";
let questionType = "";
let maxQuestions = 30;
let selectedSubjects = [];
let sessionStarted = false;
let timedMode = false;
let audioMode = false;
let hideAnswersMode = false;
let survivalMode = false;
let lives = 3;
const MAX_LIVES = 3;
let questionNumber = 0;
let totalQuestions = 0;
let questionStartTime = 0;
let timerInterval = null;
let timerStartTimeout = null;
let questionFilter = "mixed";
let currentStreak = 0;
let bestStreak = 0;
const selectedSubjectNames = new Set();
const askedQuestions = new Set();

const stats = {};
const answeredQuestions = [];

let reviewMode = false;
let reviewQueue = [];
let sessionReviewQueue = [];
let newlyQueued = 0;

let lastAnsweredRecord = null;
let survivalGameOverTimeout = null;
let pendingResults = false;

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  let s; try { s = JSON.parse(localStorage.getItem('sb_streak') || '{}'); } catch(e) { s = {}; }
  if (s.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  s.count = s.lastDate === yesterday ? (s.count || 0) + 1 : 1;
  s.lastDate = today;
  s.best = Math.max(s.best || 0, s.count);
  localStorage.setItem('sb_streak', JSON.stringify(s));
}

function loadReviewQueue() {
  try { return JSON.parse(localStorage.getItem('sb_review_queue') || '[]'); } catch(e) { return []; }
}
function saveReviewQueue(q) {
  localStorage.setItem('sb_review_queue', JSON.stringify(q));
}

const submitBtn = document.getElementById("Submit");

function rebuildSelectedSubjects() {
  selectedSubjects = [...selectedSubjectNames]
    .map(n => ({ name: n, data: subjectMap[level][n] }))
    .filter(s => s.data);
}

function setSurvivalMode(on) {
  survivalMode = on;
  topicPicker?.paint();
  document.getElementById("survival-btn").classList.toggle("selected", on);
  document.getElementById("standard-btn").classList.toggle("selected", !on);
  document.getElementById("QuestionSlider").style.display = on ? "none" : "";
  document.getElementById("AmountQuestions").style.display = on ? "none" : "";
  document.getElementById("survival-label").style.display = on ? "block" : "none";
  beep(on ? 880 : 660, 60);
}

function updateLivesDisplay() {
  const el = document.getElementById("lives-display");
  if (!el) return;
  if (!survivalMode) { el.style.display = "none"; return; }
  el.style.display = "flex";
  el.innerHTML = Array.from({ length: MAX_LIVES }, (_, i) =>
    `<span class="heart ${i < lives ? "heart-full" : "heart-empty"}">${i < lives ? "♥" : "♡"}</span>`
  ).join("");
}

function MSSelect() {
  level = "MS";
  rebuildSelectedSubjects();
  beep(660, 60);
  document.getElementById("Cadet").classList.add("selected");
  document.getElementById("Lieutenant").classList.remove("selected");
  updateStatus();
}

function HSSelect() {
  level = "HS";
  rebuildSelectedSubjects();
  beep(880, 60);
  document.getElementById("Lieutenant").classList.add("selected");
  document.getElementById("Cadet").classList.remove("selected");
  updateStatus();
}

function extractOption(question, letter) {
  const order = ["W", "X", "Y", "Z"];
  const idx = order.indexOf(letter);
  const start = question.indexOf(letter + ") ") + 3;
  const nextLetter = order[idx + 1];
  const end = nextLetter ? question.indexOf(nextLetter + ") ") : question.length;
  return question.slice(start, end).trim();
}

function getSelectedAnswer(question) {
  const options = ["W", "X", "Y", "Z"];
  for (let i = 0; i < options.length; i++) {
    const radio = document.getElementById("c" + (i + 1));
    if (radio && radio.checked) return extractOption(question, options[i]);
  }
  return "";
}

let waitingForQuestions = false;

function AddMCQuestion() {
  if (!reviewMode && (level === "" || selectedSubjects.length === 0)) return;

  // The questions download when they're first needed.
  const names = selectedSubjects.map(s => s.name);
  if (!sessionStarted && !SBBank.ready(level, names)) {
    if (waitingForQuestions) return;
    waitingForQuestions = true;
    const label = submitBtn.innerHTML;
    submitBtn.innerHTML = "LOADING…";
    SBBank.load(level, names).then(() => {
      waitingForQuestions = false;
      submitBtn.innerHTML = label;
      if (!sessionStarted) AddMCQuestion();
    }, () => {
      waitingForQuestions = false;
      submitBtn.innerHTML = label;
      SBBank.failed();
    });
    return;
  }

  if (pendingResults) {
    pendingResults = false;
    showResults();
    return;
  }

  if (currentQuestion !== "") checkAndShowAnswer();

  if (maxQuestions <= 0) {
    if (lastAnsweredRecord) {
      pendingResults = true;
      submitBtn.innerHTML = "VIEW RESULTS >";
      return;
    }
    showResults();
    return;
  }

  if (!sessionStarted) {
    // A narrow topic can hold fewer questions than the session length.
    const poolSize = selectedSubjects.reduce((n, s) =>
      n + Object.keys(s.data).filter(k => matchesFilter(k) && matchesTopic(s, k)).length, 0);
    if (poolSize === 0) { beep(200, 200); return; }
    maxQuestions = Math.min(maxQuestions, poolSize);
    sessionStarted = true;
    if (survivalMode) { lives = MAX_LIVES; maxQuestions = 9999; }
    totalQuestions = survivalMode ? 0 : maxQuestions;
    questionNumber = 0;
    submitBtn.style.display = "none";
    document.getElementById("ranks")?.remove();
    document.getElementById("SubjectContainer")?.remove();
    document.getElementById("TopicPanel")?.remove();
    document.getElementById("CampaignLength")?.remove();
    document.getElementById("OptionsPanel")?.remove();
    document.getElementById("status-indicator")?.remove();
    document.getElementById("home-link-wrap")?.remove();
    document.getElementById("review-launch")?.remove();
    startCountdown(loadQuestion);
    return;
  }

  loadQuestion();
}

function showKeyboardTip() {
  if (localStorage.getItem('sb_kb_tip_shown')) return;
  localStorage.setItem('sb_kb_tip_shown', '1');
  const tip = document.createElement('div');
  tip.id = 'kb-tip';
  tip.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:var(--surface);border:1px solid color-mix(in srgb, var(--cyan) 33%, transparent);border-radius:4px;padding:0.9rem 1.6rem 0.9rem 1.4rem;text-align:center;z-index:999;opacity:1;transition:opacity 0.5s;max-width:90vw;white-space:nowrap';
  tip.innerHTML =
    '<div style="font-size:0.58rem;letter-spacing:0.28em;color:var(--muted);margin-bottom:0.4rem">KEYBOARD SHORTCUTS</div>' +
    '<div style="font-size:0.72rem;letter-spacing:0.1em;color:var(--cyan);text-shadow:0 0 6px var(--cyan)">W / X / Y / Z &nbsp;·&nbsp; select answer &nbsp;&nbsp;|&nbsp;&nbsp; ENTER &nbsp;·&nbsp; submit</div>' +
    '<button onclick="(function(){var t=document.getElementById(\'kb-tip\');t.style.opacity=0;setTimeout(function(){t&&t.remove();},500);})()" ' +
      'style="position:absolute;top:0.3rem;right:0.5rem;background:transparent;border:none;color:var(--muted);font-size:0.8rem;cursor:pointer;font-family:inherit;padding:0;line-height:1">✕</button>';
  document.body.appendChild(tip);
  setTimeout(() => {
    tip.style.opacity = '0';
    setTimeout(() => tip.remove(), 500);
  }, 5000);
}

function loadQuestion() {
  stopTimer();
  maxQuestions--;
  questionNumber++;
  submitBtn.innerHTML = (!survivalMode && maxQuestions === 0) ? "FINISH" : "ADVANCE >";
  const ctr = document.getElementById("question-counter");
  if (ctr) {
    ctr.textContent = survivalMode ? `Q ${questionNumber}` : `${questionNumber} / ${totalQuestions}`;
    ctr.style.display = "block";
  }
  updateLivesDisplay();

  if (reviewMode) {
    if (sessionReviewQueue.length === 0) { showResults(); return; }
    const idx = Math.floor(Math.random() * sessionReviewQueue.length);
    const item = sessionReviewQueue.splice(idx, 1)[0];
    currentSubjectName = item.subjectName;
    // The answer may have been corrected since this question was saved.
    currentSubject = { [item.question]: window.SBExplain?.answerOf(item.level, item.subjectName, item.question, item.correctAnswer) ?? item.correctAnswer };
    currentQuestion = item.question;
  } else {
    const available = selectedSubjects
      .map(s => ({ ...s, keys: Object.keys(s.data).filter(k => !askedQuestions.has(k) && matchesFilter(k) && matchesTopic(s, k)) }))
      .filter(s => s.keys.length > 0);
    if (available.length === 0) { showResults(); return; }
    const pick = available[Math.floor(Math.random() * available.length)];
    currentSubjectName = pick.name;
    currentSubject = pick.data;
    currentQuestion = pick.keys[Math.floor(Math.random() * pick.keys.length)];
    askedQuestions.add(currentQuestion);
  }

  // Fetch this subject's explanations now, so "WHY?" is ready when it's needed.
  if (!hideAnswersMode) window.SBExplain?.load(levelOf(currentQuestion, currentSubjectName), currentSubjectName, currentQuestion);

  const container = document.getElementById("QuestionContainer");
  container.innerHTML = "";

  const timerHTML = timedMode ? `<div id="question-timer">⏱ 0.0s</div>` : "";

  if (currentQuestion.includes("W)")) {
    const wIdx = currentQuestion.indexOf("W) ");
    const questionText = wIdx !== -1 ? currentQuestion.slice(0, wIdx).trim() : currentQuestion;
    const opts = ["W", "X", "Y", "Z"].map((l, i) => {
      const optText = audioMode ? "" : ` ${extractOption(currentQuestion, l)}`;
      return `<label class="mc-label"><input id="c${i+1}" type="radio" name="mcq">
        <span class="opt-letter">${l})</span>${optText}
      </label>`;
    }).join("");
    container.innerHTML = `
      ${timerHTML}
      ${audioMode ? "" : `<h2 class="question-text">${questionText}</h2>`}
      <div class="mc-options">${opts}</div>`;
    questionType = "MC";
  } else {
    container.innerHTML = `
      ${timerHTML}
      ${audioMode ? "" : `<h2 class="question-text">${currentQuestion}</h2>`}
      <input id="OpenInput">`;
    questionType = "OE";
  }

  submitBtn.style.display = "block";
  document.getElementById("key-hint").style.display = "block";
  document.getElementById("EndEarly").style.display = "inline-block";
  document.getElementById("AbandonBtn").style.display = "inline-block";
  typeText(document.getElementById("Title"), reviewMode ? "REVIEW ACTIVE" : "PRACTICE ACTIVE");
  if (questionNumber === 1) showKeyboardTip();

  if (audioMode) {
    speakQuestion(currentQuestion, timedMode ? startTimer : null);
  } else if (timedMode) {
    timerStartTimeout = setTimeout(startTimer, 5000);
  }
}

function checkAndShowAnswer() {
  const timeTaken = stopTimer();

  if (questionType === "MC") {
    currentAnswer = getSelectedAnswer(currentQuestion);
  } else if (questionType === "OE") {
    const input = document.getElementById("OpenInput");
    currentAnswer = input ? input.value.toLowerCase() : "";
  }

  const correctAnswer = currentSubject[currentQuestion];

  const isCorrect = SBGrade.check({
    type: questionType, given: currentAnswer, answer: correctAnswer, question: currentQuestion,
  });

  if (isCorrect) { currentStreak++; bestStreak = Math.max(bestStreak, currentStreak); }
  else { currentStreak = 0; }
  updateStreakDisplay();

  if (!stats[currentSubjectName]) stats[currentSubjectName] = { correct: 0, total: 0, totalTime: 0 };
  stats[currentSubjectName].total++;
  if (isCorrect) stats[currentSubjectName].correct++;
  if (timeTaken !== null) stats[currentSubjectName].totalTime += timeTaken;

  if (reviewMode && isCorrect) {
    reviewQueue = reviewQueue.filter(item => item.question !== currentQuestion);
    saveReviewQueue(reviewQueue);
  }
  if (survivalMode && !isCorrect) {
    lives--;
    updateLivesDisplay();
    if (lives <= 0) survivalGameOverTimeout = setTimeout(showResults, 1200);
  }

  const record = {
    question: currentQuestion,
    subjectName: currentSubjectName,
    correctAnswer,
    userAnswer: currentAnswer,
    wasCorrect: isCorrect,
    timeTaken,
  };
  answeredQuestions.push(record);
  lastAnsweredRecord = isCorrect ? null : record;

  beep(isCorrect ? 880 : 220, isCorrect ? 100 : 150);

  const answerEl = document.getElementById("answer");
  answerEl.className = isCorrect ? "correct" : "incorrect";
  const timeTag = timeTaken !== null ? ` <span class="time-tag">${timeTaken.toFixed(1)}s</span>` : "";
  const overrideHTML = isCorrect ? "" :
    `<div class="override-wrap"><button class="override-btn" onclick="markPreviousCorrect()">✓ I ACTUALLY GOT THIS RIGHT</button></div>`;
  answerEl.innerHTML = isCorrect
    ? "Correct!" + timeTag
    : (hideAnswersMode ? "Incorrect." : `Incorrect. The correct answer was: ${correctAnswer}`) + timeTag + overrideHTML;
  addWhyBox(answerEl, record, false);
  addSaveButton(record);
}

// Review sessions can mix both levels, so find which bank a question came from.
function levelOf(question, subjectName) {
  const here = l => subjectMap[l]?.[subjectName]?.[question] !== undefined;
  return here(level) ? level : here("MS") ? "MS" : here("HS") ? "HS" : level || "HS";
}

// The "WHY?" box: explanation and study topic links. It would give the answer
// away, so it stays off when answers are hidden.
function addWhyBox(parent, record, open) {
  if (!window.SBExplain || hideAnswersMode || !parent) return;
  parent.appendChild(SBExplain.box({
    level: levelOf(record.question, record.subjectName),
    subject: record.subjectName,
    question: record.question,
    answer: record.correctAnswer,
    open,
  }));
}

// "☆ SAVE" under the answer, so the question can be found later in Progress → Saved.
function addSaveButton(record) {
  if (!window.SBBookmarks || !record) return;
  const wrap = document.createElement("div");
  wrap.className = "bm-wrap";
  wrap.style.marginTop = "0.6rem";
  wrap.appendChild(SBBookmarks.button({
    type: "question", level, subject: record.subjectName,
    front: record.question, back: record.correctAnswer,
  }));
  document.getElementById("answer").appendChild(wrap);
}

function markPreviousCorrect() {
  const record = lastAnsweredRecord;
  if (!record || record.wasCorrect) return;

  record.wasCorrect = true;
  stats[record.subjectName].correct++;

  if (survivalMode) {
    clearTimeout(survivalGameOverTimeout);
    lives = Math.min(MAX_LIVES, lives + 1);
    updateLivesDisplay();
  }
  if (reviewMode) {
    reviewQueue = reviewQueue.filter(item => item.question !== record.question);
    saveReviewQueue(reviewQueue);
  }

  lastAnsweredRecord = null;
  beep(880, 100);

  const answerEl = document.getElementById("answer");
  answerEl.className = "correct";
  answerEl.innerHTML = "Marked Correct ✓";
  addWhyBox(answerEl, record, false);
  addSaveButton(record);
}

function UpdateQuestions() {
  const slider = document.getElementById("QuestionSlider");
  document.getElementById("AmountQuestions").innerHTML = slider.value + " QUESTIONS";
  maxQuestions = Number(slider.value);
  updateSliderTrail();
  topicPicker?.paint();
}

function addSubject(subjectName, checkbox) {
  if (subjectName === "Everything") {
    if (checkbox.checked) {
      allSubjectNames.forEach(n => {
        selectedSubjectNames.add(n);
        document.getElementById(n).checked = true;
      });
    } else {
      selectedSubjectNames.clear();
      allSubjectNames.forEach(n => { document.getElementById(n).checked = false; });
    }
  } else {
    checkbox.checked ? selectedSubjectNames.add(subjectName) : selectedSubjectNames.delete(subjectName);
  }

  const label = checkbox.parentElement;
  label.classList.remove("flash");
  void label.offsetWidth;
  label.classList.add("flash");
  beep(checkbox.checked ? 600 : 400, 50);

  if (level !== "") rebuildSelectedSubjects();
  updateStatus();
}

function savePracticeStats() {
  updateStreak();
  const key = "sb_practice_" + level;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch(e) { saved = {}; }

  for (const [subj, data] of Object.entries(stats)) {
    if (!saved[subj]) saved[subj] = { correct: 0, total: 0 };
    saved[subj].correct += data.correct;
    saved[subj].total   += data.total;
  }

  const totalAnswered = answeredQuestions.length;
  const totalCorrect  = Object.values(stats).reduce((s, v) => s + v.correct, 0);
  saved._sessions  = (saved._sessions  || 0) + 1;
  saved._total     = (saved._total     || 0) + totalAnswered;
  saved._correct   = (saved._correct   || 0) + totalCorrect;
  saved._bestStreak = Math.max(saved._bestStreak || 0, bestStreak);

  localStorage.setItem(key, JSON.stringify(saved));

  if (!reviewMode) {
    const pct = totalAnswered ? Math.round(totalCorrect / totalAnswered * 100) : 0;
    const history = JSON.parse(localStorage.getItem('sb_session_history') || '[]');
    history.push({ date: new Date().toLocaleDateString('en-US', {month:'short', day:'numeric'}), ts: Date.now(), pct, correct: totalCorrect, total: totalAnswered, level, survival: survivalMode });
    if (history.length > 20) history.splice(0, history.length - 20);
    localStorage.setItem('sb_session_history', JSON.stringify(history));
  }

  if (!reviewMode) {
    const existing = loadReviewQueue();
    const existingSet = new Set(existing.map(i => i.question));
    const newMissed = answeredQuestions
      .filter(q => !q.wasCorrect && !existingSet.has(q.question))
      .map(q => ({ question: q.question, correctAnswer: q.correctAnswer, subjectName: q.subjectName, level }));
    newlyQueued = newMissed.length;
    if (newMissed.length > 0) saveReviewQueue([...existing, ...newMissed]);
  }
}

function startReviewMode() {
  if (sessionStarted || waitingForQuestions) return;
  const saved = loadReviewQueue();
  if (saved.length === 0) { beep(200, 200); return; }
  // The banks hold any corrected answers. Without them, the saved ones will do.
  waitingForQuestions = true;
  SBBank.loadFor(saved).catch(() => {}).then(() => {
    waitingForQuestions = false;
    beginReview();
  });
}

function beginReview() {
  reviewQueue = loadReviewQueue();
  if (reviewQueue.length === 0) return;
  reviewMode = true;
  hideAnswersMode = false;   // reviewing is for learning the answers
  sessionReviewQueue = [...reviewQueue];
  maxQuestions = sessionReviewQueue.length;
  totalQuestions = maxQuestions;
  sessionStarted = true;
  submitBtn.style.display = "none";
  document.getElementById("ranks")?.remove();
  document.getElementById("SubjectContainer")?.remove();
  document.getElementById("TopicPanel")?.remove();
  document.getElementById("CampaignLength")?.remove();
  document.getElementById("OptionsPanel")?.remove();
  document.getElementById("status-indicator")?.remove();
  document.getElementById("home-link-wrap")?.remove();
  document.getElementById("review-launch")?.remove();
  startCountdown(loadQuestion);
}

function showResults() {
  savePracticeStats();
  const container = document.getElementById("QuestionContainer");
  document.getElementById("answer").innerHTML = "";
  document.getElementById("streak-display").style.display = "none";
  document.getElementById("lives-display").style.display = "none";
  document.getElementById("question-counter").style.display = "none";
  document.getElementById("key-hint").style.display = "none";
  document.getElementById("EndEarly").style.display = "none";
  document.getElementById("AbandonBtn").style.display = "none";
  submitBtn.style.display = "none";

  const totalAnswered = answeredQuestions.length;
  const totalCorrect = Object.values(stats).reduce((s, v) => s + v.correct, 0);
  const overallPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const scoreColor = overallPct >= 70 ? "var(--green)" : overallPct >= 40 ? "var(--orange)" : "var(--magenta)";

  const barChartHTML = `
    <div class="bar-chart">
      ${Object.entries(stats).map(([name, data]) => {
        const pct = data.total ? Math.round((data.correct / data.total) * 100) : 0;
        const color = pct >= 70 ? "var(--green)" : pct >= 40 ? "var(--orange)" : "var(--magenta)";
        return `
          <div class="bar-col">
            <span class="bar-col-pct" style="color:${color}">${pct}%</span>
            <div class="bar-col-track">
              <div class="bar-col-fill" style="height:${pct}%; background:${color}; box-shadow: 0 0 8px ${color};"></div>
            </div>
            <span class="bar-col-label">${name}</span>
          </div>`;
      }).join("")}
    </div>`;

  const subjectBarsHTML = Object.entries(stats).map(([name, data]) => {
    const pct = data.total ? Math.round((data.correct / data.total) * 100) : 0;
    const color = pct >= 70 ? "var(--green)" : pct >= 40 ? "var(--orange)" : "var(--magenta)";
    const avgTime = timedMode && data.total ? (data.totalTime / data.total).toFixed(1) + "s avg" : "";
    const feedback =
      pct === 100 ? "Perfect — keep it up!" :
      pct >= 70   ? "Strong — review any misses." :
      pct >= 40   ? "Needs work — revisit this subject." :
                    "Struggling — focus study time here.";
    return `
      <div class="subject-row">
        <span class="subject-label">${name}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${pct}%; background:${color};"></div>
        </div>
        <span class="subject-score">${data.correct}/${data.total} (${pct}%)${avgTime ? " · " + avgTime : ""}</span>
        <span class="subject-feedback">${feedback}</span>
      </div>`;
  }).join("");

  const timedHTML = (() => {
    const timed = answeredQuestions.filter(q => q.timeTaken !== null);
    if (!timedMode || timed.length === 0) return "";
    const avg = (timed.reduce((s, q) => s + q.timeTaken, 0) / timed.length).toFixed(1);
    const fastest = timed.reduce((a, b) => a.timeTaken < b.timeTaken ? a : b);
    const slowest = timed.reduce((a, b) => a.timeTaken > b.timeTaken ? a : b);
    const trim = t => t.length > 60 ? t.slice(0, 60) + "…" : t;
    return `
      <h3>RESPONSE TIMES</h3>
      <div class="timing-stats">
        <div class="timing-row"><span class="timing-label">AVERAGE</span><span class="timing-val">${avg}s</span></div>
        <div class="timing-row"><span class="timing-label">FASTEST</span><span class="timing-val">${fastest.timeTaken.toFixed(1)}s</span><span class="timing-q">${trim(fastest.question)}</span></div>
        <div class="timing-row"><span class="timing-label">SLOWEST</span><span class="timing-val">${slowest.timeTaken.toFixed(1)}s</span><span class="timing-q">${trim(slowest.question)}</span></div>
      </div>`;
  })();

  const missed = answeredQuestions.filter(q => !q.wasCorrect);
  const missedHTML = missed.length === 0
    ? `<p class="no-misses">Perfect score — no incorrect answers!</p>`
    : missed.map(q => `
      <div class="missed-card">
        <p class="missed-q">${q.question}</p>
        <p class="missed-yours">Your answer: <span>${q.userAnswer || "(no answer)"}</span></p>
        ${hideAnswersMode
          ? `<p class="missed-queued">⚑ Added to your <a href="/Progress/#review">Review Queue</a> — open it there to see the answer and why</p>`
          : `<p class="missed-correct">Correct answer: <span>${q.correctAnswer}</span></p>`}
        <p class="missed-subject">Subject: ${q.subjectName}${q.timeTaken !== null ? ` · ${q.timeTaken.toFixed(1)}s` : ""}</p>
      </div>`).join("");

  container.innerHTML = `
    <div class="results-screen">
      <h2>${reviewMode ? "REVIEW RESULTS" : "YOUR RESULTS"}</h2>
      <div class="overall-score">
        <svg class="score-ring" viewBox="0 0 120 120">
          <circle class="ring-bg"   cx="60" cy="60" r="50"/>
          <circle class="ring-fill" cx="60" cy="60" r="50"
            stroke="${scoreColor}"
            stroke-dasharray="${overallPct * 3.14159} 314.159"
            transform="rotate(-90 60 60)"/>
        </svg>
        <div class="score-text">
          <span class="score-pct" style="color:${scoreColor}">${overallPct}%</span>
          <span class="score-fraction">${totalCorrect} / ${totalAnswered}</span>
          ${bestStreak > 0 ? `<span class="score-streak">best streak: ${bestStreak}</span>` : ""}
        </div>
      </div>
      ${timedHTML}
      <h3>SUBJECT BREAKDOWN</h3>
      ${barChartHTML}
      <div class="subject-breakdown">${subjectBarsHTML}</div>
      <h3>MISSED QUESTIONS (${missed.length})</h3>
      <div class="missed-list">${missedHTML}</div>
      ${reviewMode
        ? `<p class="review-note">⚑ ${Object.values(stats).reduce((s,v)=>s+v.correct,0)} cleared from queue — ${reviewQueue.length} still pending.</p>`
        : newlyQueued > 0 ? `<p class="review-note">⚑ ${newlyQueued} missed question${newlyQueued !== 1 ? 's' : ''} added to your Review Queue.</p>` : ''}
      <div class="debrief-actions">
        <button class="debrief-btn" onclick="location.reload()">PRACTICE AGAIN</button>
        <button class="debrief-btn debrief-btn-secondary" onclick="location.href='index.html'">HOME</button>
      </div>
    </div>`;

  container.querySelectorAll(".missed-card").forEach((card, i) => addWhyBox(card, missed[i], false));
}


// ── AUDIO BEEP ────────────────────────────────────────────────────────────────
function beep(freq = 880, duration = 80) {
  if (window.SBSettings && !window.SBSettings.get('sound')) return;
  try {
    const ac = new (window.AudioContext || window["webkitAudioContext"])();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.12, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration / 1000);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + duration / 1000);
  } catch (e) {}
}

// ── SPEECH ────────────────────────────────────────────────────────────────────
function speakQuestion(questionStr, onComplete) {
  if (!window.speechSynthesis) { onComplete?.(); return; }
  window.speechSynthesis.cancel();
  const wIdx = questionStr.indexOf("W) ");
  let text;
  if (wIdx !== -1) {
    const questionText = questionStr.slice(0, wIdx).trim();
    const optTexts = ["W", "X", "Y", "Z"].map(l => `${l}: ${extractOption(questionStr, l)}`).join(". ");
    text = questionText + ". " + optTexts;
  } else {
    text = questionStr;
  }
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.92;
  utt.pitch = 1;
  if (onComplete) utt.onend = onComplete;
  window.speechSynthesis.speak(utt);
}

// ── TIMER ─────────────────────────────────────────────────────────────────────
function startTimer() {
  questionStartTime = Date.now();
  timerInterval = setInterval(() => {
    const el = document.getElementById("question-timer");
    if (!el) return;
    const elapsed = ((Date.now() - questionStartTime) / 1000).toFixed(1);
    el.textContent = `⏱ ${elapsed}s`;
    el.className = elapsed > 15 ? "timer-warning" : "";
  }, 100);
}

function stopTimer() {
  clearTimeout(timerStartTimeout);
  timerStartTimeout = null;
  clearInterval(timerInterval);
  timerInterval = null;
  if (!timedMode || questionStartTime === 0) return null;
  const t = (Date.now() - questionStartTime) / 1000;
  questionStartTime = 0;
  return t;
}

// ── TYPING EFFECT ─────────────────────────────────────────────────────────────
function typeText(el, text, speed = 50) {
  el.innerHTML = "";
  let i = 0;
  const iv = setInterval(() => {
    el.innerHTML = text.slice(0, i) + '<span class="blink-cursor">|</span>';
    i++;
    if (i > text.length) clearInterval(iv);
  }, speed);
}

// ── STUDY TOPICS ──────────────────────────────────────────────────────────────
let topicPicker = null;
function initTopics() {
  const mount = document.getElementById("topic-picker");
  if (!mount || !window.SBTopics) return;
  topicPicker = SBTopics.picker({
    mount,
    subjects: () => level === "" ? [] : selectedSubjects.map(s => s.name),
    items: n => SBTopics.bankItems(n, subjectMap[level][n], matchesFilter),
    ready: n => SBBank.ready(level, n),
    load: n => SBBank.load(level, n),
    need: () => survivalMode ? 0 : maxQuestions,
    empty: "Pick your level and at least one subject to choose topics.",
  });
}
function matchesTopic(subject, key) {
  return !topicPicker || topicPicker.allows(subject.name, key, subject.data[key]);
}

// ── STATUS INDICATOR ──────────────────────────────────────────────────────────
function updateStatus() {
  topicPicker?.refresh();
  const indicator = document.getElementById("status-indicator");
  if (!indicator) return;

  const ready = level !== "" && selectedSubjectNames.size > 0;
  const levelText = level === "MS" ? "MIDDLE SCHOOL" : level === "HS" ? "HIGH SCHOOL" : null;
  const subjectList = [...selectedSubjectNames].join(" · ");

  const levelRow = levelText
    ? `<div class="status-row"><span class="status-check">✓</span><span class="status-item">${levelText}</span></div>`
    : `<div class="status-row"><span class="status-arrow">→</span><span class="status-needed">SELECT YOUR LEVEL</span></div>`;

  const subjectRow = selectedSubjectNames.size > 0
    ? `<div class="status-row"><span class="status-check">✓</span><span class="status-item">${subjectList}</span></div>`
    : `<div class="status-row"><span class="status-arrow">→</span><span class="status-needed">PICK AT LEAST ONE SUBJECT</span></div>`;

  const dotClass = ready ? "dot-ready" : "dot-offline";
  const statusColor = ready ? "var(--green)" : "var(--orange)";
  const statusText = ready ? "SYSTEMS READY" : "SYSTEMS OFFLINE";

  indicator.innerHTML = `
    ${levelRow}
    ${subjectRow}
    <div class="status-row status-overall">
      <span class="${dotClass}"></span>
      <span style="color:${statusColor};text-shadow:0 0 8px ${statusColor}">${statusText}</span>
    </div>`;
}

// ── COUNTDOWN ─────────────────────────────────────────────────────────────────
function startCountdown(callback) {
  const container = document.getElementById("QuestionContainer");
  let count = 3;
  container.innerHTML = `<div class="countdown" role="status" aria-live="polite">${count}</div>`;
  beep(440, 120);
  const iv = setInterval(() => {
    count--;
    if (count > 0) {
      container.innerHTML = `<div class="countdown" role="status" aria-live="polite">${count}</div>`;
      beep(440, 120);
    } else {
      clearInterval(iv);
      container.innerHTML = `<div class="countdown" role="status" aria-live="polite" style="color:var(--green);text-shadow:0 0 40px var(--green)">GO</div>`;
      beep(880, 200);
      setTimeout(callback, 500);
    }
  }, 800);
}

// ── SLIDER TRAIL ─────────────────────────────────────────────────────────────
function updateSliderTrail() {
  const slider = document.getElementById("QuestionSlider");
  if (!slider) return;
  const pct = (slider.value - slider.min) / (slider.max - slider.min) * 100;
  slider.style.background = `linear-gradient(to right, #00f5ff ${pct}%, #0f1535 ${pct}%)`;
}

// ── STREAK ────────────────────────────────────────────────────────────────────
function updateStreakDisplay() {
  const el = document.getElementById("streak-display");
  if (!el) return;
  if (currentStreak === 0) { el.style.display = "none"; return; }
  el.style.display = "flex";
  const color = currentStreak >= 25 ? "var(--magenta)" : currentStreak >= 10 ? "var(--orange)" : "var(--green)";
  el.innerHTML = `<span style="color:${color};text-shadow:0 0 12px ${color}">⚡ CHAIN: ${currentStreak}</span>`;
  if ([5, 10, 25].includes(currentStreak)) {
    el.classList.remove("streak-pop");
    void el.offsetWidth;
    el.classList.add("streak-pop");
  }
}

// ── QUESTION FILTER ───────────────────────────────────────────────────────────
function matchesFilter(key) {
  if (questionFilter === "mc") return key.includes("W)");
  if (questionFilter === "oe") return !key.includes("W)");
  return true;
}

// ── INIT ──────────────────────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  typeText(document.getElementById("Title"), "PRACTICE QUIZ");
  updateSliderTrail();
  initTopics();

  // Review queue UI
  const rq = loadReviewQueue();
  const rlEl = document.getElementById("review-launch");
  if (rlEl) {
    if (rq.length > 0) {
      rlEl.innerHTML = `<button class="review-queue-btn" onclick="startReviewMode()">⚑ PRACTICE MISSED QUESTIONS <span class="review-queue-count">${rq.length}</span></button>
        <p class="review-queue-empty"><a href="/Progress/#review">SEE THEM WITH ANSWERS →</a></p>`;
    } else {
      rlEl.innerHTML = `<p class="review-queue-empty">Review queue is empty — missed questions appear here after practice.</p>`;
    }
  }

  // URL param auto-select (from weak spot link on Progress page)
  const params = new URLSearchParams(location.search);
  const pLevel = params.get('level');
  const pSubject = params.get('subject');
  let pTopics = [];
  if (pLevel === 'MS') MSSelect();
  else if (pLevel === 'HS') HSSelect();
  if (pSubject) {
    const cb = document.getElementById(pSubject);
    if (cb) { cb.checked = true; addSubject(pSubject, cb); }
    // ?topic=genetics,cells, from the study pages. Applied once the level is set.
    pTopics = (params.get('topic') || '').split(',').filter(Boolean);
  }

  // Apply practice defaults from Settings (URL params take priority)
  if (window.SBSettings) {
    const ds = window.SBSettings.all();
    if (!pLevel && ds.defaultLevel) {
      if (ds.defaultLevel === 'MS') MSSelect();
      else if (ds.defaultLevel === 'HS') HSSelect();
    }
    if (ds.defaultCount != null) {
      const slider = document.getElementById('QuestionSlider');
      if (slider) { slider.value = ds.defaultCount; UpdateQuestions(); }
    }
    if (!pSubject && ds.defaultSubjects && ds.defaultSubjects.length) {
      ds.defaultSubjects.forEach(subj => {
        const cb = document.getElementById(subj);
        if (cb) { cb.checked = true; addSubject(subj, cb); }
      });
    }
  }
  if (pTopics.length) topicPicker?.set({ [pSubject]: pTopics });
  document.getElementById("QuestionSlider").addEventListener("input", updateSliderTrail);
  updateStatus();
  document.getElementById("TimedMode").addEventListener("change", e => { timedMode = e.target.checked; });
  document.getElementById("AudioMode").addEventListener("change", e => { audioMode = e.target.checked; });
  document.getElementById("HideAnswers").addEventListener("change", e => { hideAnswersMode = e.target.checked; });
  document.getElementById("standard-btn").classList.add("selected");
  document.querySelectorAll('input[name="qtype"]').forEach(r =>
    r.addEventListener("change", e => { questionFilter = e.target.value; topicPicker?.refresh(); })
  );

  document.addEventListener("keydown", e => {
    if (document.activeElement?.id === "OpenInput") return;
    // Let Enter open the WHY? box or follow its links.
    if (e.key === "Enter" && e.target.closest?.(".why")) return;
    if (e.key === "Enter") { e.preventDefault(); AddMCQuestion(); return; }
    if (questionType === "MC") {
      const map = { w: 0, x: 1, y: 2, z: 3 };
      const idx = map[e.key.toLowerCase()];
      if (idx !== undefined)
        document.querySelectorAll('input[name="mcq"]').forEach((r, i) => r.checked = i === idx);
    }
  });
});
