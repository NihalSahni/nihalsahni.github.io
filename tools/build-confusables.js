// Finds real science words that are only a letter or two away from an answer
// (endothermic / exothermic, alkane / alkene) and writes them into grade.js,
// so they're never forgiven as typos. Run after adding questions:
//   node tools/build-confusables.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');

require(path.join(ROOT, 'grade.js'));
const { fold, words, stem, distance, typosAllowed } = globalThis.SBGrade._internals;

const bank = {};
vm.createContext(bank);
vm.runInContext(read('question.js'), bank);

const targets = new Set();
for (const s of ['Biology', 'Chemistry', 'Physics', 'Math', 'EarthSpace', 'Energy'])
  for (const l of ['MS', 'HS'])
    for (const [q, a] of Object.entries(bank[l + s]))
      if (!q.includes('W)')) words(fold(a)).forEach(w => { if (/^[a-z]{5,}$/.test(w)) targets.add(w); });

// Lookalikes worth blocking even if the site's own text never uses them.
const EXTRA = `endothermic exothermic mitosis meiosis alkane alkene alkyne methane ethane propane butane pentane hexane
heptane octane nonane decane methanol ethanol propanol butanol methyl ethyl propyl butyl hypotonic hypertonic isotonic
hyperbola parabola absorption adsorption afferent efferent abduction adduction biotic abiotic sexual asexual ileum ilium
ureter urethra stalactite stalagmite neuron neutron neutrino photon proton fission fusion nitrate nitrite nitride sulfate
sulfite sulfide phosphate phosphite phosphide chlorate chlorite chloride fluorine fluoride chlorine bromine bromide iodine
iodide sucrose sucrase lactose lactase maltose maltase saturated unsaturated aldose ketose chromatin chromatid centromere
centrosome centriole glycogen glucagon nucleus nucleolus perihelion aphelion symmetric asymmetric interphase prophase
metaphase anaphase telophase increase decrease increases decreases increasing decreasing northern southern northeast
northwest southeast southwest eastern western convection conduction radiation concave convex anode cathode anion cation
silicon silicone positive negative magnesium manganese inductor conductor intensive extensive intrusive extrusive
hypothermia hyperthermia hypoglycemia hyperglycemia interspecific intraspecific intercellular intracellular
endocytosis exocytosis endoskeleton exoskeleton endocrine exocrine`.split(/\s+/);

const vocab = new Set(EXTRA);
for (const f of ['question.js', 'Learn.js', 'Flashcards.js', 'Words.js'])
  for (const w of read(f).toLowerCase().match(/[a-z]{4,}/g)) vocab.add(w);

const out = new Set(EXTRA);
for (const t of targets) for (const v of vocab)
  if (Math.abs(v.length - t.length) <= 2 && stem(v) !== stem(t) && distance(v, t) <= typosAllowed(t)) out.add(v);

const list = [...out].sort();
const file = path.join(ROOT, 'grade.js');
const src = fs.readFileSync(file, 'utf8');
fs.writeFileSync(file, src.replace(/(\/\* CONFUSABLES-START \*\/)[\s\S]*?(\n\s*\/\* CONFUSABLES-END \*\/)/,
  (_, a, b) => `${a}\n  const CONFUSABLES = new Set('${list.join(' ')}'.split(' '));${b}`));
console.log(`${list.length} lookalike words written to grade.js`);
