// ── Answer checker ───────────────────────────────────────────────────────────
// The one place that decides if an answer is right. Practice, the Buzzer
// Trainer and the Online Arena server (party/game.js) all use it.
//
//   Multiple choice: must be the exact option. No forgiveness.
//   Numbers/formulas: must be the same value. 12,500 = 12500 and 1/2 = 0.5,
//                     but 12,600 is not 12,500 and 5 is not -5.
//   Words:            small typos are fine (1 letter in a 5-7 letter word,
//                     2 in a longer one), unless the typo is a different real
//                     word: "exothermic" is never a typo of "endothermic".
//
// After adding questions, run:  node tools/build-confusables.js
// After changing this file, test: node tools/test-grade.js
(function (root) {
  // Real words that look like an answer. Written by tools/build-confusables.js.
  /* CONFUSABLES-START */
  const CONFUSABLES = new Set('abduction abiotic absorption accelerating accelerator acidity action activating activator active actively adaptive addition adduction adhere adsorption affect afferent aldose alien alive alkane alkene alkyne alley allotropes allows altimeter altitude altitudes anabolic anaphase andreas angular anion anode antimony antinode aphelion apply approximating archaea archaean archean arises around arterioles arthropod arthropods asbestosis ascending asexual associating association aster asteroid asymmetric australia australian autumn averaged aves azeotropes back bacteria bacterial bakes bands baryonic basal based basic basis batesian bathymetric batteries bayes bearing beats beets bells bending bends benzoic bilaterally billion binding binds biotic block blood bloom blowing bodied bonding bones born boson botane bowling bridge bright brings bromide bromine bubble buses butanal butane butanol butyl cadherins caldaria calls calor calorie calories capillus carbo carbon carbonic carbons carbonyl carboxyl cards carnivore carnivores cartesian cases catabolic catalase catalysis cathode cation caves cello cellulase cementation centers centi centrifuge centriole centrioles centromere centrosome century cerebral chairs chance change changed charge charged charger charges charlene charles chart cheir chemically chemicals chest chlorate chloric chloride chlorides chlorine chlorite choosing chordae chordates chromate chromatic chromatid chromatids chromatin chromite chromosomal cinder citrate clams class clinical closing cnidarian cnidarians codified codominant codon collection colon color coloring comes commensalists compressing compressional compressor concave condition conducting conduction conductor conference conformity conic conjunction connection connectivity conservative constantly constraint constructing construction contact contains content continent continents contours contractile contracting contradiction convection convective convenience converge convergence convergent converges converging conversion converted convex cooking cores coronal correction cortical cosine crest criminal critically cruising crushing crusta crystallographic currency currently cyan cyclo cyclopentane cytoskeletal deca decane decision decompose decrease decreased decreases decreasing deficiency defined deflection deinos delay deletion demos dependent depending depth descending dessert detection diamagnetic dichloride dielectric diethylene dihydrogen dilation dilution dimes dinitrogen direction directions dispersing dispersity dispersive dissolved distant distinct diver divergence diverging diverse divisor doing dominance dressing driver duration easterlies eastern eater eclipse ectoderm ectotherm ectothermic edge editing education edwin efferent efficient efficiently eight ejection ejections electric electrically electro electrode electrodes electrolytes electrolytic electron electronic electronics embedded emptying emulsion endocrine endocytosis endoderm endodermis endoskeleton endosperm endotherm endothermic enormous enter equations erupting erwin esker estrogen ethane ethanol ethene ethyl ethyne eubacteri eubacteria eukarya eukaryote eukaryotes eukaryotic ever evolution exclusive exergy exerting existing exocrine exocytosis exoskeleton exothermic experimental experimenter exploiting exploring explosion exponentially expression extensive exterior external extrusive faraway father fathers fearing features ferromagnetic fever fibrous fication fight finding fissio fission flask fleeing flesh flight flood floor flowers fluorescence fluorescent fluoride fluorides fluorine fluorite food forced formal forth fractio fraction fractional fractions freeze frequent frequently friction frictional function functions fusio fusion gases gastric genes genos genotype genus geothermally glacies glia glowing glucagon glycerol glycogen granite graphed graphene graphic graphing graphite graphy gravitation gravitationally greek gumball harmless harmonic harness hear heard heat heaters heating hedge helical helices heptane here herring heterotroph heterotrophic heterotrophs heterotrophy hexane histogram hitting holds holes hologram holts homes homogenous hoping hybrida hydrated hyperbola hyperglycemia hyperthermia hypertonic hypoglycemia hypothermia hypotonic idea ileum ilium improve improved improves inactive inactivity incandescence inclination incline included inclusion increase increased increases increasing incubator independently induction inductor inertia inertial infected infection infects inferior inflated inflection ingested ingestion initial injected injects inland insecta inserted inserting instances instant insulated insulation integral intensive intercellular interior internally interphase interspecific intertidal interval intervals intracellular intraspecific intrusive invented invention inverse inversion inverter inverters iodide iodine ions irradiation isolation isotherm isothermal isothermic isotonic ization joint ketose lack lactase lactation lactose lamina late later lateral lays leather leathery levee level lever lier ligare light lighting line linea lined lines lipase liter lithospheric live lived liver livermore lives lock locus lorenz lover lower lowers luster lysosomal magmatic magnesia magnesium magnet magnetism magnetite magneto magnets maintains males maltase maltose manganese manometer master maternal mechanically medial meiosis melts membraned mesozoic metabolic metabolism metallic metals metaphase meteoric meteoro meteors meter methane methanol methyl methylene microgrid microscope microscopes microscopic microscopy might millibar millimeter million mission missions mitochondri mitochondrial mitosis mitter mixes mixture moderate moderated moderates modifies modulation molar molarity molecula molecular molecule molecules moles mollusca mollusk mollusks moment moments money monocot monocots monocyte month motility motional mount mountainous mounting mouth multiplication mutation mutations mutualists nanometer nation native nearing nebular negation negative negatively nematode nephrons neuron neurons neutrino neutrinos neutro neutron neutrons never newtons night nitrate nitride nitrification nitrite node nonane northeast northern northwest notation nucleolus nucleons nucleotide nucleus oases observation octahedron octane older onion orange organizational original orion oscillating oscillator osmolality otter ovulation pacific paint pairs pane pangea pants parabola parabolic parallax parallelos parameter parasites parasitic parhelion parties pentane peptido peri perihelion perpendiculum petals petra petro pheno phenotypic phobic phosphane phosphate phosphide phosphite phosphor phosphoric phosphoros phosphorous photon photons photosynthes photosynthesize photosynthetic physically picometers place placental plan plane planes planet planets planktos plans plant plants plasm plate plated plating plays plowing polar polarity poles pollution polus polymers ponds pons poplar population pores position positive positively potentially pours powder powers pregnant principal principle print prion prior production prokaryote prokaryotes prokaryotic propane propanol proper prophage prophase propose propyl protease protects protic proto proton protons protozoa pseudopod pseudopods pulled pyramidal quadruped quadrupled quantus quart radi radiated radiation radiative radiator radii radios radium radius radix raises ratio rational reactance reacting reactio reaction reactivation reactive reactivity reassortment receive reflecting reflection refraction refractive regression relating relation relative relatively relativus relaxation resection resistant resolution retinal ribose ribosom ride rides ridge ridged rift right rigs river robots rock rocks rotation rots round rover runge rust sample saturare saturated saves scope scored section sector seed selecting selection selective sells sending sequenced serve sexual share sharp shearing shells showed sides sight silicon silicone silvery simpler simplex simply sitting skate slant slash slate slight sloped slower slowing soar solar sold soles solver sonar sonic south southeast southern southwest spallation spark spectroscope spend spongy springy sprint square squared squares stability stage stages stalactite stalactites stalagmite stalagmites stand stapes stare start starts stat station statue status stays steam stigma stomatal stomate store stores streak string subducting sucrase sucrose sulfate sulfide sulfite sulfur swells symmetric tarnish tearing tells telophase temperate temperature template teres term terminus tetrahedra tetrahedron texts them there therm therme thermo thermocline these thigmotropism three tides tight tiles times tires titanite titrate tonic tower towers transferase transfers transform transitional transitive translation transportation transported transpose transversal treat trioxide tripled triplet trophic typical tyrosine understood universal universe unreactive unrefined unsaturated ureter urethra valuable values vantage variance variation vascular veils velocitas ventricles vents ventus venus vision viviparous volcanism volcano volcanos volta voltaic waning warming waxes wearing weather weight wells western where while wings with worth write xeno youth zone'.split(' '));
  /* CONFUSABLES-END */

  const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const NUMBER_WORD_RE = new RegExp('\\b(' + NUMBER_WORDS.join('|') + ')\\b', 'g');
  const SCALE = { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
  const SUPERS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';

  // Each row: the spellings of one unit.
  const UNITS = {};
  [
    ['m', 'meter', 'meters', 'metre', 'metres'], ['cm', 'centimeter', 'centimeters'],
    ['mm', 'millimeter', 'millimeters'], ['km', 'kilometer', 'kilometers'], ['nm', 'nanometer', 'nanometers'],
    ['g', 'gram', 'grams'], ['kg', 'kilogram', 'kilograms'], ['mg', 'milligram', 'milligrams'],
    ['s', 'sec', 'secs', 'second', 'seconds'], ['min', 'mins', 'minute', 'minutes'],
    ['h', 'hr', 'hrs', 'hour', 'hours'], ['day', 'days'], ['year', 'years', 'yr', 'yrs'],
    ['l', 'liter', 'liters'], ['ml', 'milliliter', 'milliliters'], ['mol', 'mole', 'moles'],
    ['n', 'newton', 'newtons'], ['j', 'joule', 'joules'], ['kj', 'kilojoule', 'kilojoules'],
    ['w', 'watt', 'watts'], ['kw', 'kilowatt', 'kilowatts'], ['v', 'volt', 'volts'],
    ['a', 'amp', 'amps', 'ampere', 'amperes'], ['ohm', 'ohms', 'ω'], ['pa', 'pascal', 'pascals'],
    ['hz', 'hertz'], ['k', 'kelvin', 'kelvins'], ['atm', 'atmosphere', 'atmospheres'],
    ['%', 'percent'], ['°', 'degree', 'degrees'], ['°c', 'degrees celsius', 'celsius'],
    ['°f', 'degrees fahrenheit', 'fahrenheit'], ['mile', 'miles', 'mi'], ['foot', 'feet', 'ft'],
    ['inch', 'inches'], ['yard', 'yards'], ['dollar', 'dollars'], ['cent', 'cents'],
    ['m/s', 'meters per second'], ['m/s^2', 'meters per second squared'],
  ].forEach(row => row.forEach(name => { UNITS[name] = row[0]; }));

  // Write the same thing the same way: dashes, exponents, commas in big
  // numbers, "two" as 2, and so on.
  function fold(s) {
    return String(s == null ? '' : s)
      .replace(/⁻/g, '^-')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUPERS.indexOf(c)).join(''))
      .replace(/\^-\^/g, '^-')
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, c => SUBS.indexOf(c))
      .toLowerCase()
      .replace(/½/g, '1/2').replace(/¼/g, '1/4').replace(/¾/g, '3/4')
      .replace(/[‐‑‒–—−]/g, '-')
      .replace(/['’‘`]/g, '')
      .replace(/\*\*/g, '^')
      .replace(/[×·*⋅]/g, 'x')
      .replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/\+\/?-(?=\s*[\d√])/g, '±')
      .replace(/\bsquare root of\s*|\bsqrt\s*/g, '√')
      .replace(/√\((\w+)\)/g, '√$1')
      .replace(/(^|[^a-z])pi(?![a-z])/g, '$1π')
      .replace(/sulph/g, 'sulf')
      .replace(/\$\s*(?=[\d.])/g, '')
      .replace(/\b\d{1,3}(,\d{3})+(?!\d)/g, m => m.replace(/,/g, ''))
      .replace(NUMBER_WORD_RE, w => NUMBER_WORDS.indexOf(w))
      .replace(/\b(negative|minus)\s+(?=[\d.])/g, '-')
      .replace(/(\d)\s*:\s*(?=\d)/g, '$1 to ')
      .replace(/\s+/g, ' ').trim()
      .replace(/[.!?]+$/, '').trim();
  }

  const squash = s => s.replace(/\s+/g, '');

  // The value of a plain number, fraction, mixed number or a × 10^b. Else null.
  function valueOf(s) {
    let m;
    const n = '(-?(?:\\d+\\.?\\d*|\\.\\d+))';
    if ((m = s.match(new RegExp('^\\+?' + n + '$')))) return Number(m[1]);
    if ((m = s.match(new RegExp('^' + n + ' ?/ ?(\\d+)$')))) return Number(m[1]) / Number(m[2]);
    if ((m = s.match(/^(-?)(\d+) (?:and )?(\d+)\/(\d+)$/)) && Number(m[3]) < Number(m[4])) {
      return (m[1] ? -1 : 1) * (Number(m[2]) + Number(m[3]) / Number(m[4]));
    }
    if ((m = s.match(new RegExp('^' + n + ' ?(?:x ?10 ?\\^ ?|e)\\(?([+-]?\\d+)\\)?$')))) return Number(m[1] + 'e' + Number(m[2]));
    if ((m = s.match(new RegExp('^' + n + ' (hundred|thousand|million|billion|trillion)$')))) return Number(m[1]) * SCALE[m[2]];
    return null;
  }

  // "50 meters" -> number "50", unit "m". No known unit -> unit "".
  function splitUnit(s) {
    const m = s.match(/^(.*?\d)(\s*)([a-z%°ω][^\d]*(?:\^2)?)$/);
    const unit = m && UNITS[m[3].trim()];
    if (!unit) return { num: s, unit: '', bare: false };
    // "12m" could be algebra, so a lone letter stuck to the number stays put.
    return { num: m[1], unit, bare: m[3].length === 1 && !m[2] && /[a-z]/.test(m[3]) };
  }

  function sameNumber(given, answer) {
    const g = splitUnit(given), a = splitUnit(answer);
    const gv = valueOf(g.num), av = valueOf(a.num);
    if (gv === null || av === null) return false;
    if (g.unit && a.unit && g.unit !== a.unit) return false;
    if (!g.unit !== !a.unit && (g.bare || a.bare)) return false;
    // 2/4 isn't 1/2: Science Bowl wants fractions simplified.
    if (g.num.includes('/') && a.num.includes('/') && !/ /.test(g.num.trim() + a.num.trim())) return squash(g.num) === squash(a.num);
    return Math.abs(gv - av) <= 1e-9 * Math.max(1e-9, Math.abs(av));
  }

  // Edits needed to turn a into b. Two swapped letters count as one.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i || j));
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] : 1 + Math.min(d[i - 1][j], d[i][j - 1], d[i - 1][j - 1]);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  // Same word, singular or plural: enzyme/enzymes, bacterium/bacteria.
  function stem(w) {
    if (w.length < 4) return w;
    return w.replace(/ical$/, 'ic').replace(/ies$/, 'y').replace(/sis$/, 'se').replace(/us$/, 'i')
      .replace(/(ch|sh|x|ss)es$/, '$1').replace(/([^s])s$/, '$1')
      .replace(/(on|um)$/, 'a').replace(/ae$/, 'a');
  }

  const typosAllowed = word => word.length < 5 ? 0 : word.length < 8 ? 1 : 2;

  function sameWord(given, answer) {
    if (given === answer) return true;
    if (!/^[a-z]+$/.test(answer) || !/^[a-z]+$/.test(given)) {
      return /^[^a-z]+$/.test(given + answer) && sameNumber(given, answer);
    }
    if (stem(given) === stem(answer)) return true;
    if (CONFUSABLES.has(given) || CONFUSABLES.has(stem(given))) return false;
    return distance(given, answer) <= typosAllowed(answer);
  }

  // Split into words, dropping ones that don't change the meaning.
  function words(s) {
    const list = s
      .replace(/([a-z]{3,})-(?=[a-z\d])/g, '$1 ').replace(/(\d)-(?=[a-z]{3,})/g, '$1 ')
      .replace(/([a-zé])\/(?=[a-z])/g, '$1 ')
      .replace(/[()\[\]"=,;:]/g, ' ').replace(/\.(?!\d)/g, ' ')
      .split(' ').filter(Boolean);
    const kept = list.filter((w, i) => !/^(the|and|it|they|its|is|are)$/.test(w) &&
      !(/^an?$/.test(w) && i < list.length - 1 && /^[a-z]{3,}$/.test(list[i + 1])));
    return kept.length ? kept : list;
  }

  const isMath = s => /[\d=+^√π<>≤≥±]/.test(s) && !/[a-z]{3,}/.test(s.replace(/\b(sin|cos|tan|log|and)\b|(sin|cos|tan|log)(?=\()/g, ''));

  function sameItem(given, answer) {
    if (!given) return false;
    if (squash(given) === squash(answer)) return true;
    if (sameNumber(given, answer)) return true;
    if (valueOf(splitUnit(answer).num) !== null) return false;
    if (isMath(answer)) {
      const bare = s => squash(s).replace(/^[a-z]=/, '');
      return bare(given) === bare(answer);
    }
    const g = words(given), a = words(answer);
    if (g.join('') === a.join('')) return true; // "sea floor" / "seafloor"
    return g.length === a.length && a.every((w, i) => sameWord(g[i], w));
  }

  function listItems(s) {
    if (/[()]/.test(s)) return [s];
    return s.split(/\s*(?:[,;]\s*(?:and\s+|or\s+)?|\s(?:and|or)\s)\s*/).filter(Boolean);
  }

  // "Identify all of the following" can be answered in any order. "Put these
  // in order" can't.
  function anyOrder(question) {
    const q = String(question || '').toLowerCase();
    if (/\b(order|rank|arrange|sequence|respectively)\b/.test(q)) return false;
    return /\ball of\b|\bidentify\b|\bby number\b|\b(which|what|name|list|give)( are)?( the)? (two|three|four|five)\b/.test(q);
  }

  function checkTyped(given, answer, question) {
    let g = fold(given), a = fold(answer);
    if (!g) return false;
    // "1) Green; 2) Purple": the numbers are only labels.
    const unlabel = s => /^1\) /.test(s) ? s.replace(/(^|[,;]\s*)\d\)\s+/g, '$1') : s;
    g = unlabel(g); a = unlabel(a);

    if (sameItem(g, a)) return true;

    // "Cilia or pseudopodia": either one is right.
    if (/ or /.test(a) && !/[\d=]/.test(a) && a.split(' or ').some(part => sameItem(g, part))) return true;

    const ai = listItems(a);
    if (ai.length < 2) return false;
    let gi = listItems(g);
    if (gi.length !== ai.length && ai.every(x => /^\d$/.test(x))) gi = g.split(/[\s,;]+|and/).filter(Boolean); // "1 3 4"
    if (gi.length !== ai.length) return false;
    if (ai.every((x, i) => sameItem(gi[i], x))) return true;
    if (!anyOrder(question) && !/ or /.test(a)) return false;
    const left = [...gi];
    return ai.every(x => {
      const i = left.findIndex(y => sameItem(y, x));
      if (i === -1) return false;
      left.splice(i, 1);
      return true;
    });
  }

  root.SBGrade = {
    // type is 'MC' or 'OE'. For MC, given is the text of the option picked.
    check({ type, given, answer, question }) {
      if (type === 'MC') return String(given || '').trim() !== '' && String(given).trim() === String(answer).trim();
      return checkTyped(given, answer, question);
    },
    _internals: { fold, words, stem, distance, typosAllowed },
  };
})(globalThis);
