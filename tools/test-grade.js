// Checks the answer checker against every question and a list of tricky cases.
//   node tools/test-grade.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
require(path.join(ROOT, 'grade.js'));
const { check } = globalThis.SBGrade;
const bank = {};
vm.createContext(bank);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'question.js'), 'utf8').replace(/^\uFEFF/, ''), bank);

let ran = 0, failed = 0;
function expect(want, type, given, answer, question = '') {
  ran++;
  if (check({ type, given, answer, question }) === want) return;
  if (++failed <= 40) console.log(`FAIL: "${given}" for "${answer}" should be ${want ? 'RIGHT' : 'WRONG'}  ${question.slice(0, 90)}`);
}
function option(q, letter) {
  const next = { W: 'X', X: 'Y', Y: 'Z' }[letter];
  return q.slice(q.indexOf(letter + ') ') + 3, next ? q.indexOf(next + ') ') : q.length).trim();
}

for (const l of ['MS', 'HS']) for (const s of ['Biology', 'Chemistry', 'Physics', 'Math', 'EarthSpace', 'Energy']) {
  for (const [q, a] of Object.entries(bank[l + s])) {
    if (q.includes('W)')) {
      const right = ['W', 'X', 'Y', 'Z'].filter(x => check({ type: 'MC', given: option(q, x), answer: a, question: q }));
      ran++;
      if (right.length !== 1) { failed++; console.log(`FAIL: ${right.length} choices count as right: ${q}`); }
    } else {
      expect(true, 'OE', a, a, q);
      expect(true, 'OE', a.toLowerCase(), a, q);
      expect(false, 'OE', '', a, q);
      expect(false, 'OE', 'qqqqqq', a, q);
      // Any plain number: one more, and the opposite sign, must be wrong.
      if (/^-?\d+(\.\d+)?$/.test(a)) {
        expect(false, 'OE', String(Number(a) + 1), a, q);
        expect(false, 'OE', String(Number(a) * 10 || 7), a, q);
        if (Number(a)) expect(false, 'OE', String(-Number(a)), a, q);
      }
    }
  }
}

const RIGHT = [
  ['mitocondrion', 'Mitochondrion'], ['mitochondria', 'Mitochondrion'], ['enzyme', 'Enzymes'], ['epipelagc zone', 'Epipelagic zone'],
  ['tyndall effect', 'The Tyndall effect'], ['increases', 'It increases'], ['mid atlantic ridge', 'Mid-Atlantic Ridge'],
  ['photosythesis', 'Photosynthesis'], ['12500', '12,500'], ['12,500', '12500'], ['0.5', '1/2'], ['.29', '0.29'], ['1.50', '1.5'],
  ['2', 'Two'], ['two', '2'], ['-1', 'Negative one'], ['negative 5', '-5'], ['−5', '-5'], ['540', '540°'], ['540 degrees', '540°'],
  ['126', '$126'], ['5 mi', '5 miles'], ['5', '5 miles'], ['25 meters', '25'], ['-3', 'x = -3'], ['x=-3', 'x = -3'],
  ['6.34*10^5', '6.34 × 10^5'], ['634000', '6.34 × 10^5'], ['1e-4', '1 × 10^-4'], ['sqrt3', '√3'], ['sqrt(3)', '√3'], ['10pi', '10π'],
  ['2pi/3', '2π/3'], ['+-7', '±7'], ['6x² + 5x - 6', '6x^2 + 5x - 6'], ['6x^2+5x-6', '6x^2 + 5x - 6'], ['1000000', '1 million'],
  ['4:1', '4 to 1'], ['2 1/4', '2 and 1/4'], ['2.25', '2 and 1/4'], ['1 3 4', '1, 3, 4'], ['1 and 3', '1, 3'], ['1,3', '1 and 3'],
  ['head thorax and abdomen', 'Head, thorax, and abdomen'], ['cilia', 'Cilia or pseudopodia'], ['5 or -1/3', '-1/3 or 5'],
  ['(6,6)', '(6, 6)'], ['2 butanol', '2-Butanol'], ['iron (iii) periodate', 'Iron(III) periodate'], ['green, purple, blue', '1) Green; 2) Purple; 3) Blue'],
];
const WRONG = [
  ['exothermic', 'Endothermic'], ['decrease', 'Increase'], ['it decreases', 'It increases'], ['meiosis', 'Mitosis'], ['alkene', 'Alkane'],
  ['southern blot', 'Northern blot'], ['nucleolus', 'Nucleus'], ['sucrase', 'Sucrose'], ['hypertonic', 'Hypotonic'], ['neutron', 'Neuron'],
  ['neon', 'Neuron'], ['efferent', 'Afferent'], ['12600', '12,500'], ['12,600', '12500'], ['5', '-5'], ['15', '1.5'], ['2/1', '1/2'],
  ['2/4', '1/2'], ['5 km', '5 miles'], ['105', '10^5'], ['1 to 4', '4 to 1'], ['5 billion', '5'], ['3, 1, 2', '1, 2, 3'], ['1, 2', '1, 2, 3'],
  ['13', '1, 3'], ['(8, 6)', '(6, 8)'], ['6x^2 - 5x - 6', '6x^2 + 5x - 6'], ['√5', '√3'], ['three', 'Two'], ['12', '12m'], ['type b', 'Type A'],
  ['50 meters', '50 meters per second'], ['atomic mass = 13; net charge = 1', 'Atomic mass = 13; net charge = -1'],
];
RIGHT.forEach(([g, a]) => expect(true, 'OE', g, a));
WRONG.forEach(([g, a]) => expect(false, 'OE', g, a));
expect(true, 'OE', '3, 1', '1, 3', 'Identify all of the following: 1) a; 2) b; 3) c');
expect(false, 'OE', '3, 1', '1, 3', 'Arrange all of the following in increasing order');
expect(false, 'MC', '2', '-2');
expect(false, 'MC', '', 'Increase');

console.log(`${ran} checks, ${failed} failed`);
process.exit(failed ? 1 : 0);
