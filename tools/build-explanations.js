// Builds /explanations/<level>-<subject>/<0-7>.json, which the "WHY?" box reads.
//
//   node tools/build-explanations.js          build the files
//   node tools/build-explanations.js --flags  also list questions worth a second look
//
// Source: tools/explanations/<level><subject>.txt, one line per question:
//   index|explanation|Study Topic; Study Topic|!note about a doubtful question
// Run tools/build-banks.js too after editing question.js.
// index is the question's place in question.js (Object.keys order). If you add
// or remove questions there, add new ones at the END so these still line up.
// An explanation of "=MSEnergy:18" reuses the text of that other question.
// The hand-written explanations in build-question-pages.js win where they exist.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { hash, partOf, PARTS } = require('../explain.js');
const { PAGES, SUBJECTS } = require('./build-question-pages.js');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const site = {};
vm.createContext(site);
vm.runInContext(read('question.js') + ';' + read('Learn.js') + ';globalThis.CONCEPTS = CONCEPTS', site);

// The middle school page only shows topics marked MS. The high school page
// shows the unmarked ones.
const onPage = { MS: {}, HS: {} };
for (const subject of Object.keys(site.CONCEPTS)) {
  for (const c of site.CONCEPTS[subject].items) {
    (c.level === 'MS' ? onPage.MS : onPage.HS)[c.term] = subject;
  }
}
// Middle school versions of high school topics, where "X (Basic)" isn't the name.
const MS_VERSION = {
  'Minerals': 'Minerals & Rocks', 'Earthquakes & Seismic Waves': 'Earthquakes (Basic)',
  'Geologic Time Scale': 'Geologic Time (Basic)', 'Fossils & Paleontology': 'Fossils (Basic)',
  "Earth's Interior": "Earth's Layers", 'Cloud Formation & Precipitation': 'Humidity & Clouds',
  'River Systems & Hydrology': 'Rivers, Lakes & Wetlands', 'Ozone Layer': 'Ozone & Atmosphere Protection',
  'Moon Phases': 'Moon & Eclipses', 'Stellar Evolution': 'Stars & the Sun (Basic)',
  'Star Life Cycles': 'Stars & the Sun (Basic)', 'Periodic Trends': 'Periodic Table',
  'Organic Chemistry': 'Carbon Chemistry (Basic)', 'Gas Laws': 'Gases (Basic Properties)',
  'Electromagnetic Spectrum': 'Color & Electromagnetic Waves', 'Electrostatics': 'Electricity & Static Charge',
  'Kinematics': 'Motion & Speed', 'Momentum & Impulse': 'Momentum (Basic)',
  'Probability & Combinations': 'Probability (Basic)',
};
const MAX_TOPICS = 3;

const problems = [];
const flags = [];
const source = {};
for (const level of ['MS', 'HS']) {
  for (const { key } of SUBJECTS) {
    const set = level + key;
    source[set] = {};
    for (const line of read(`tools/explanations/${set}.txt`).split('\n')) {
      if (!line.trim()) continue;
      const [index, text, topics, note] = line.replace(/\r$/, '').split('|');
      if (source[set][index]) problems.push(`${set} ${index}: listed twice`);
      source[set][index] = { text, topics: (topics || '').split(';').map(t => t.trim()).filter(Boolean), note };
    }
  }
}

function pickTopics(level, terms, where) {
  const first = [], rest = [];
  for (const term of terms) {
    if (level === 'HS') {
      if (onPage.HS[term]) first.push([term, onPage.HS[term], 'HS']);
      else problems.push(`${where}: "${term}" isn't on the high school page`);
      continue;
    }
    const basic = onPage.MS[term] ? term : onPage.MS[term + ' (Basic)'] ? term + ' (Basic)' : MS_VERSION[term];
    if (basic) {
      if (!onPage.MS[basic]) problems.push(`${where}: "${basic}" isn't on the middle school page`);
      first.push([basic, onPage.MS[basic], 'MS']);
      // "Minerals & Rocks" says less than "Minerals", so offer the fuller card too.
      if (basic === MS_VERSION[term]) rest.push([term, onPage.HS[term], 'HS']);
    } else if (onPage.HS[term]) rest.push([term, onPage.HS[term], 'HS']);
    else problems.push(`${where}: no topic called "${term}"`);
  }
  const seen = new Set();
  return [...first, ...rest].filter(t => !seen.has(t[0]) && seen.add(t[0])).slice(0, MAX_TOPICS);
}

let total = 0, noTopic = 0, unexplained = 0;
const out = {};
for (const level of ['MS', 'HS']) {
  for (const { key, slug } of SUBJECTS) {
    const set = level + key;
    const written = new Map(PAGES[level][slug].q);
    const file = { topics: [], questions: {} };
    const topicIndex = new Map();
    Object.keys(site[set]).forEach((question, i) => {
      const entry = source[set][i];
      // Newer questions may not have one yet; the page shows LOOK IT UP instead.
      if (!entry) { unexplained++; return; }
      let text = written.get(i) || entry.text;
      if (text[0] === '=') {
        const [other, n] = text.slice(1).split(':');
        text = source[other] && source[other][n] && source[other][n].text;
      }
      if (!text || text[0] === '=' || /[<>|]/.test(entry.text)) problems.push(`${set} ${i}: bad text`);
      const picked = pickTopics(level, entry.topics, `${set} ${i}`);
      if (!picked.length) noTopic++;
      const id = hash(question);
      if (file.questions[id]) problems.push(`${set} ${i}: hash collision`);
      file.questions[id] = [text, ...picked.map(t => {
        const k = t.join('|');
        if (!topicIndex.has(k)) { topicIndex.set(k, file.topics.length); file.topics.push(t); }
        return topicIndex.get(k);
      })];
      if (entry.note) flags.push({ set, i, note: entry.note.slice(1), question, answer: site[set][question], overridden: written.has(i) });
      total++;
    });
    const extra = Object.keys(source[set]).filter(i => +i >= Object.keys(site[set]).length);
    if (extra.length) problems.push(`${set}: lines for questions that don't exist: ${extra.join(', ')}`);
    out[`${level}-${key}`] = file;
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s). Nothing was written.`);
  process.exit(1);
}
fs.mkdirSync(path.join(ROOT, 'explanations'), { recursive: true });
for (const name of Object.keys(out)) {
  const dir = path.join(ROOT, 'explanations', name);
  fs.mkdirSync(dir, { recursive: true });
  // Each part carries only the study topics its own questions point to.
  const parts = Array.from({ length: PARTS }, () => ({ topics: [], questions: {} }));
  for (const [id, [text, ...topics]] of Object.entries(out[name].questions)) {
    const part = parts[partOf(id)];
    part.questions[id] = [text, ...topics.map(i => {
      const topic = out[name].topics[i];
      let at = part.topics.findIndex(t => t.join('|') === topic.join('|'));
      if (at < 0) at = part.topics.push(topic) - 1;
      return at;
    })];
  }
  parts.forEach((part, i) => fs.writeFileSync(path.join(dir, i + '.json'), JSON.stringify(part)));
}
console.log(`built ${total} explanations in ${Object.keys(out).length * PARTS} files (${noTopic} without a study topic, ${flags.length} flagged, ${unexplained} questions have none yet)`);
if (process.argv.includes('--flags')) {
  for (const f of flags) console.log(`\n${f.set} ${f.i}${f.overridden ? ' [uses build-question-pages text]' : ''}\n  Q: ${f.question}\n  A: ${f.answer}\n  ${f.note}`);
}
