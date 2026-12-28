// ── Word parts ───────────────────────────────────────────────────────────────
// Common prefixes, roots and endings in science words, for the WORD PARTS tab
// and flashcard deck on the study pages.
//
// One per line:  part | meaning | example words | subjects | HS (optional)
//   subjects: B Biology, C Chemistry, P Physics, E Earth Science, N Energy,
//             M Math, or * for every subject
//   HS at the end means high school only.
// "Known" is tracked by the part itself, so don't list the same one twice.
(function () {
  var PREFIXES = `
a-, an-|without, not|abiotic (not living), anaerobic (without oxygen), asexual|*
ab-|away from|absorb, abduct, aberration|B P|HS
ad-|to, toward|adhesion, adduct, adapt|B C|HS
allo-|other, different|allotrope, allele, allopatric|B C|HS
amphi-|both|amphibian (lives both in water and on land), amphoteric|B C
ana-|up, back|anabolic (building up), anaphase, analysis|B C|HS
ante-|before, in front|anterior, antenatal|B|HS
anti-|against, opposite|antibiotic, antibody, anticline, antimatter|*
apo-|away from|apogee (farthest from Earth), apoptosis|B E|HS
aqua-, aqui-|water|aquatic, aquifer, aqueous|B C E
auto-|self|autotroph (makes its own food), automatic|B
bi-|two|bisect, bipedal, binary fission|*
cata-|down|catabolic (breaking down), catalyst, cataract|B C|HS
centi-|one hundredth|centimeter, centigram|P M
circum-|around|circumference, circumscribe|M E
co-, con-, com-|together|covalent, concentric, convergent, compound|*
contra-, counter-|against, opposite|contraction, contrapositive, counterclockwise|M P
de-|down, remove|dehydrate, decompose, deforestation, descend|*
deca-, dec-|ten|decagon, decane, decade|M C
deci-|one tenth|decimal, decibel, deciliter|P M
di-|two|carbon dioxide, dipole, dicot|C P B
dia-|across, through|diameter, diagonal, diaphragm|M B
dis-|apart, away|dissolve, dispersion, dissect|C P B
dodeca-|twelve|dodecagon, dodecahedron|M
dys-|bad, difficult|dysfunction, dyslexia, dystrophy|B|HS
ecto-|outside|ectotherm, ectoderm|B
endo-|within, inside|endothermic, endoskeleton, endocytosis|B C
epi-|upon, above|epidermis, epicenter, epiphyte|B E
equi-|equal|equilateral, equinox, equilibrium|M P E
eu-|true, good|eukaryote (has a true nucleus), eutrophic|B
ex-, exo-|out, outside|exothermic, exoskeleton, exosphere, exhale|*
extra-|outside, beyond|extracellular, extraterrestrial, extrapolate|B E M
femto-|10⁻¹⁵ (a millionth of a billionth)|femtometer, femtosecond|P|HS
giga-|billion|gigawatt, gigahertz, gigabyte|P N
hemi-|half|hemisphere, hemizygous|E M B
hepta-|seven|heptagon, heptane|M C
hetero-|different, other|heterotroph, heterozygous, heterogeneous|B C
hexa-|six|hexagon, hexane, hexapod (an insect)|M C B
homo-, homeo-|same|homozygous, homogeneous, homeostasis|B C
hyper-|above, too much|hypertonic, hypertension, hyperthermia|B
hypo-|below, too little|hypodermis, hypothermia, hypotonic|B
icosa-|twenty|icosahedron|M|HS
in-, im-, ir-|not|insoluble, invertebrate, immiscible, irrational|*
infra-|below|infrared, infrasound|P
inter-|between|interstellar, intersect, interphase|B E M
intra-|within|intracellular, intravenous, intraspecific|B|HS
iso-|equal, same|isotope, isobar, isosceles, isotonic|*
kilo-|thousand|kilogram, kilometer, kilowatt|P N M
macro-|large|macroscopic, macromolecule, macrophage|B C
mega-|million, or very large|megawatt, megahertz, megafauna|P N
meso-|middle|Mesozoic, mesosphere, mesoderm|E B
meta-|change, after|metamorphosis, metamorphic, metaphase|B E
micro-|small, or one millionth|microscope, microbe, micrometer|B P
milli-|one thousandth|milliliter, millimeter, milligram|C P M
mono-|one|monomer, monocot, carbon monoxide, monatomic|C B M
multi-|many|multicellular, multiply|B M
nano-|one billionth|nanometer, nanotechnology|C P
neo-|new|neonatal, neon (named as the "new" gas), Neogene|B E|HS
non-|not|nonmetal, nonrenewable, nonvascular|*
nona-|nine|nonagon, nonane|M C
octa-, octo-|eight|octagon, octopus, octane|M C B
omni-|all|omnivore, omnidirectional|B
paleo-|ancient, old|paleontology, Paleozoic, paleoclimate|E B
pan-|all|Pangaea (all Earth), pandemic, pancreas|E B
para-|beside|parallel, paramagnetic, parasite (one who eats beside another)|M B P|HS
penta-|five|pentagon, pentane|M C
peri-|around, near|perimeter, perihelion, pericardium|M E B
pico-|10⁻¹² (one trillionth)|picometer, picosecond|P C|HS
poly-|many|polygon, polymer, polyatomic, polyploid|M C B
post-|after|postnatal, posterior|B|HS
pre-|before|Precambrian, prenatal, prediction|B E
pro-|before, forward|prokaryote, propel, prophase|B P
proto-|first|proton, protostar, prototype|P E B
pseudo-|false|pseudopod (false foot), pseudoscience|B
quad-, quadri-|four, square|quadrilateral, quadruped, quadrant, quadratic|M B
re-|again, back|renewable, reflect, reproduce, recycle|*
semi-|half, partly|semicircle, semiconductor, semipermeable|M P B
sub-|under, below|subatomic, subduction, subsonic, subscript|*
super-, supra-|above, beyond|supernova, supersonic, supersaturated|E P C
syn-, sym-|together|synthesis, symbiosis, syncline, symmetry|*
tera-|trillion|terawatt, terabyte|P N|HS
tetra-|four|tetrahedron, tetrapod (four-limbed animal), carbon tetrachloride|M B C
trans-|across, through|transpiration, transparent, transform boundary, translation|*
tri-|three|triangle, trilobite, triceps, trinomial|M B E
ultra-|beyond|ultraviolet, ultrasound|P
un-|not|unsaturated, unbalanced force, unconformity|*
uni-|one|unicellular, unit, universe|B M E
`;

  var ROOTS = `
aero|air|aerobic, aerosol, aerodynamic|B C P
alti|high|altitude, altimeter, altostratus|E
angio|vessel|angiosperm (seeds in a fruit), angioplasty|B|HS
annu, enni|year|annual, perennial, millennium|B M
anthropo|human|anthropology, anthropogenic|B N|HS
arthro|joint|arthropod (jointed foot), arthritis|B
astro, aster|star|astronomy, asteroid, astronaut|E
baro, bar|pressure, weight|barometer, isobar, barycenter|E P
bathy|deep|bathymetry, bathyscaphe, batholith|E|HS
bio|life|biology, biosphere, antibiotic, biofuel|B N
brachi|arm|brachial artery, brachiopod, brachiate (swing by the arms)|B|HS
bronch|windpipe branch|bronchi, bronchitis|B|HS
calor|heat|calorie, calorimeter|C P N
carbo|carbon, coal|carbohydrate, Carboniferous, hydrocarbon|C N
carcin|cancer|carcinogen, carcinoma|B|HS
cardi|heart|cardiac, cardiovascular, cardioid|B M
carn|meat|carnivore|B
cephal|head|cephalopod (head-foot, such as a squid)|B
centr|center|centripetal, concentric, epicenter|P M E
chlor|green|chlorophyll, chloroplast, chlorine|B C
chondr|cartilage, grain|mitochondria, chondrocyte, chondrite|B E|HS
chrom|color|chromosome, chromatography, monochromatic|B C P
chron|time|chronometer, geochronology, synchronous|E P
cosm|universe|cosmology, cosmic rays, microcosm|E
cry|cold, ice|cryosphere, cryogenics|E P
cumul|heap|cumulus, cumulonimbus, cumulative|E M
cyan|blue|cyanobacteria, cyanide, cyanosis|B C|HS
cycl|circle|cyclone, bicycle, cyclotron, water cycle|E P
cyt|cell|cytoplasm, cytology, erythrocyte|B
dendr|tree, branch|dendrite, dendrochronology|B E|HS
derm|skin|epidermis, dermatology, echinoderm|B
dont, dent|tooth|orthodontist, dentist, mastodon|B
duct|lead, carry|conductor, induction, aqueduct|P N
dyn|force, power|dynamics, dynamo, aerodynamic|P N
electr|electricity|electron, electrolysis, electromagnet|C P N
erythr|red|erythrocyte (red blood cell)|B|HS
fer|carry, bear|conifer (carries cones), aquifer, transfer|B E
fiss|split|fission, fissure, fissile|N P E
flect, flex|bend|reflection, flexible, inflection point|P M
fract, frag|break|fraction, fracture, refraction, fragment|P M E
gastr|stomach|gastric juice, gastropod (stomach-foot, such as a snail)|B
geo|Earth|geology, geothermal, geometry|E N M
gluc, glyc|sugar|glucose, glycogen, glycolysis|B C
grad|step, slope|gradient, gradual, graduated cylinder|C P M
grav|heavy|gravity, gravitropism, gravitation|P E
gymn|naked|gymnosperm (naked seed)|B|HS
heli|sun|heliocentric, helium, perihelion|E C
hem, haem|blood|hemoglobin, hemorrhage, hemophilia|B
hepat|liver|hepatitis, hepatocyte|B|HS
herb|plant|herbivore, herbicide|B
hist|tissue|histology, histamine, histone|B|HS
hydr|water|hydroelectric, dehydrate, hydrosphere|*
hygr|wet, moisture|hygrometer, hygroscopic|E C
ign|fire|igneous, ignite|E N
kary|nucleus (kernel)|eukaryote, prokaryote, karyotype|B
kine, cine|motion|kinetic energy, kinematics, telekinesis|P N
lacto, lact|milk|lactose, lactic acid, lactation|B C
later|side|equilateral, bilateral symmetry, quadrilateral|M B
leuk, leuc|white|leukocyte (white blood cell), leukemia|B|HS
lign|wood|lignin, lignite|B N|HS
lip|fat|lipid, liposome, lipase|B C
lith|stone|lithosphere, Neolithic, batholith|E
lumin, luc|light|luminous, bioluminescence, translucent|P B
lun|moon|lunar, lunar eclipse|E
magn|great|magnify, magnitude|P E
mamm|breast|mammal, mammary gland|B|HS
meter, metr|measure|thermometer, geometry, metric|*
mito|thread|mitosis, mitochondria|B|HS
morph|form, shape|metamorphic, amorphous, morphology|B E C
mort, necro|death|mortality, necrosis|B|HS
mot, mob|move|motor, motion, mobile|P
muta|change|mutation, commutative, permutation|B M
my, myo|muscle|myocardium, myosin, myoglobin|B|HS
myc|fungus|mycology, mycorrhiza|B|HS
nebul|cloud, mist|nebula, nebulizer|E
nephr, ren|kidney|nephron, renal artery, adrenal gland|B|HS
neur|nerve|neuron, neurology, neurotransmitter|B
noct, nox|night|nocturnal, equinox|B E
nuc|kernel, center|nucleus, nuclear, nucleotide|B C N
ocul, ophthalm|eye|ocular lens, binoculars, ophthalmologist|B|HS
ornith|bird|ornithology, ornithischian (bird-hipped dinosaur)|B E|HS
orth|straight, right|orthogonal, orthopedics, orthocenter|M B|HS
osmo|push|osmosis, osmotic pressure|B C|HS
oste, oss|bone|osteoporosis, ossify, osteoblast|B
ovi, ov|egg|ovary, oviparous (egg-laying), ovulation|B
ox|oxygen (originally "sharp, acid")|oxide, oxidation, dioxide|C B
path|disease, feeling|pathogen, pathology|B
ped, pod|foot|bipedal, arthropod, tripod|B
pend, pens|hang|pendulum, suspension bridge|P
petr|rock|petroleum, petrify, petrology|E N
phag|eat|phagocyte, bacteriophage, esophagus|B
phon|sound|microphone, telephone, phonograph|P
phos, phot|light|photosynthesis, photon, phosphorescent|P B N
phyll|leaf|chlorophyll, mesophyll|B
phyt|plant|phytoplankton, epiphyte, bryophyte|B
pneum|air, lung|pneumonia, pneumatic|B P
pter|wing|pterosaur, helicopter, Lepidoptera (butterflies)|B E
pulm|lung|pulmonary artery|B|HS
pyr|fire|pyroclastic, pyrotechnics, pyrolysis|E C
radi|ray, spoke|radius, radiation, radioactive|M P N
rhiz|root|rhizome, rhizoid, mycorrhiza|B|HS
rupt|break, burst|eruption, rupture, interrupt|E
sacchar|sugar|polysaccharide, monosaccharide|B C|HS
saur|lizard|dinosaur, pterosaur|E B
sect, seg|cut|bisect, dissect, intersect, segment|M B
seism|shaking|seismograph, seismic wave|E
sol|sun|solar, solstice, insolation|E N
solv, solu|loosen|solvent, dissolve, solution|C
son|sound|supersonic, resonance, sonar|P
spec, spect|look, see|spectrum, spectroscope, inspect|P C
spir|breathe|respiration, transpiration, spirometer|B
stell|star|stellar, constellation, interstellar|E
strat|layer|stratosphere, stratus, stratigraphy|E
tact, tang|touch|contact force, tangent, tactile|P M
tect|builder|tectonics, architect|E|HS
tele|far|telescope, telemetry, telecommunication|P E
tens, tend|stretch|tension, hypotenuse, tendon, extend|P M B
terr|land, earth|terrestrial, terrain, territory|E B
therm|heat|thermometer, endothermic, geothermal, isotherm|*
thromb|clot|thrombocyte (platelet), thrombosis|B|HS
tors, tort|twist|torsion, torque, distort|P|HS
tox|poison|toxin, toxic, neurotoxin|B C
tract|pull|attraction, contract, protractor|P M
vapor, vap|steam|evaporation, vaporize|C E
vas, vaso|vessel|vascular plant, vasodilation|B|HS
vect|carry|vector, convection|P M B|HS
ven|vein|vena cava, venule, intravenous|B|HS
vers, vert|turn|vertebra, inverse, convert|M B
vitr, vitre|glass|in vitro, vitreous luster|B E|HS
viv, vit|life|survive, vitamin, vivarium|B
volv, volut|roll, turn|revolve, evolution, convoluted|E B|HS
xen|foreign, strange|xenolith, xenon, xenotransplant|E C B|HS
xer|dry|xerophyte (dry-climate plant), xeric|B|HS
zo|animal|zoology, zooplankton, protozoa|B
zyg|joined, yoked|zygote, homozygous, syzygy|B E|HS
`;

  var SUFFIXES = `
-able, -ible|can be done|renewable, soluble, divisible, combustible|*
-al, -ar|related to|thermal, chemical, solar, polar|*
-ane|carbon chain with only single bonds|methane, propane, butane|C N
-ase|enzyme|lipase, polymerase, amylase|B C
-ate|ion with more oxygen (in salts)|sulfate SO₄²⁻, nitrate NO₃⁻|C
-blast|builder, bud|osteoblast (bone builder), blastula|B|HS
-cene|recent|Holocene, Pleistocene, Eocene|E|HS
-centric|centered on|heliocentric, geocentric|E
-cide|killer|pesticide, herbicide, bactericide|B C
-clast, -clastic|break, broken|osteoclast, clastic rock, pyroclastic|B E|HS
-cline|slope|syncline, anticline, thermocline|E
-cyte|cell|leukocyte, erythrocyte, phagocyte|B
-cytosis|cell taking in or releasing|endocytosis, exocytosis|B|HS
-derm|skin, layer|endoderm, echinoderm|B
-duct|tube, leads|aqueduct, bile duct, conduct|B P
-ectomy|surgical removal|appendectomy, tonsillectomy|B|HS
-emia|condition of the blood|anemia, leukemia, hypoglycemia|B|HS
-ene|has a carbon double bond|ethene, propene, alkene|C|HS
-escence, -escent|giving off light, or becoming|fluorescence, luminescent, efflorescence|P C
-fer, -ferous|carrying|aquifer, conifer, Carboniferous|E B
-fication, -fy|making|classification, lithification, magnify|*
-gen|maker, producer|hydrogen (water maker), pathogen, allergen|C B
-genesis|creation, beginning|gametogenesis, orogenesis, biogenesis|B E
-gon|angle|polygon, pentagon, hexagon|M
-gram|something drawn or written|diagram, histogram, cardiogram|M B
-graph|tool that records, or a drawing|seismograph, photograph, graph|E M P
-graphy|writing about, mapping|geography, topography, oceanography|E
-hedron|face (of a solid)|tetrahedron, polyhedron, octahedron|M
-ic|related to|atomic, seismic, metallic, acidic|*
-ide|simple negative ion or two-part compound|chloride, sulfide, carbon dioxide|C
-ine|halogen, or an amine|chlorine, iodine, caffeine|C|HS
-ism|process, condition, belief|metabolism, magnetism, mutualism|B P
-ist|person who studies|biologist, chemist, physicist|*
-ite|rock or mineral; also an ion with less oxygen|granite, calcite, nitrite NO₂⁻|E C
-itis|swelling, inflammation|arthritis, tonsillitis, bronchitis|B
-ium, -um|metal or element|sodium, calcium, platinum|C
-kinesis|movement|cytokinesis, chemokinesis|B|HS
-lateral|side|equilateral, quadrilateral, bilateral|M B
-lith|stone|monolith, batholith, stromatolite|E|HS
-logy|study of|biology, geology, ecology, meteorology|*
-lysis|breaking apart|hydrolysis, electrolysis, glycolysis|C B
-mer|part|polymer, monomer, isomer|C B
-meter|measuring tool; also a unit of length|thermometer, barometer, kilometer|*
-metry|science of measuring|geometry, trigonometry, stoichiometry|M C
-nomial|term|binomial, trinomial, polynomial|M
-nomy|law, system|astronomy, taxonomy, agronomy|E B
-oid|like, in the form of|asteroid (starlike), ellipsoid, metalloid|E M C
-ol|alcohol|ethanol, methanol, glycerol|C N
-oma|tumor|carcinoma, melanoma|B|HS
-on|particle|proton, electron, photon, neutron|P C
-ose|sugar|glucose, fructose, sucrose, lactose|B C
-osis|process or condition|mitosis, osmosis, metamorphosis|B
-ous|full of, having|igneous, gaseous, porous, aqueous|E C
-pause|stop, boundary|tropopause, stratopause, menopause|E|HS
-phase|stage|prophase, metaphase, anaphase|B
-phile, -philic|loving|hydrophilic, thermophile, acidophile|C B
-phobe, -phobic|fearing|hydrophobic, photophobic|C B
-plasm|formed material|cytoplasm, protoplasm|B
-plast|formed, molded|chloroplast, chromoplast|B
-ploid|sets of chromosomes|haploid, diploid, polyploid|B|HS
-pod|foot|gastropod, cephalopod, arthropod|B
-scope|tool for looking|microscope, telescope, periscope|B P
-scopy|looking at, examining|spectroscopy, microscopy|C P|HS
-some|body|chromosome, ribosome, lysosome|B
-sperm|seed|angiosperm, gymnosperm|B
-sphere|ball, layer around Earth|hemisphere, atmosphere, lithosphere|E
-stasis, -stat|standing still|homeostasis, thermostat|B N
-therm|heat|ectotherm, endotherm, isotherm|B E
-thesis|placing|photosynthesis, hypothesis|B
-tion, -sion|action or process|evaporation, erosion, fusion, digestion|*
-tomy|cutting|anatomy, lobotomy, phlebotomy|B|HS
-tron|device or particle|cyclotron, magnetron|P|HS
-troph, -trophic|feeding, food|autotroph, heterotroph, trophic level|B
-tropism|turning toward|phototropism, gravitropism|B
-ule|tiny|molecule, capsule, venule|C B|HS
-vore|eater|carnivore, herbivore, omnivore|B
-yne|has a carbon triple bond|ethyne, propyne, alkyne|C|HS
-zoic|life|Mesozoic, Paleozoic, Cenozoic|E
`;

  var SUBJECTS = { B: 'Biology', C: 'Chemistry', P: 'Physics', E: 'Earth Science', N: 'Energy', M: 'Math' };
  var TYPES = { prefix: 'PREFIX', root: 'ROOT', suffix: 'ENDING' };

  function parse(text, type) {
    return text.trim().split('\n').map(function (line) {
      var p = line.split('|');
      return {
        part: p[0], type: type, meaning: p[1], examples: p[2],
        // null means it shows up in every subject
        subjects: p[3] === '*' ? null : p[3].split(' ').map(function (s) { return SUBJECTS[s]; }),
        hsOnly: p[4] === 'HS'
      };
    });
  }
  var ALL = parse(PREFIXES, 'prefix').concat(parse(ROOTS, 'root'), parse(SUFFIXES, 'suffix'));

  // opts: level 'HS'/'MS', subject or 'ALL', type 'all'/'prefix'/'root'/'suffix', query
  function list(opts) {
    var q = (opts.query || '').toLowerCase();
    return ALL.filter(function (p) {
      if (p.hsOnly && opts.level !== 'HS') return false;
      if (opts.type && opts.type !== 'all' && p.type !== opts.type) return false;
      if (opts.subject && opts.subject !== 'ALL' && p.subjects && p.subjects.indexOf(opts.subject) === -1) return false;
      return !q || (p.part + ' ' + p.meaning + ' ' + p.examples).toLowerCase().indexOf(q) !== -1;
    });
  }

  function html(parts) {
    if (!parts.length) return '<p class="wp-none">NO MATCHES FOUND</p>';
    return '<p class="search-count">' + parts.length + ' WORD PART' + (parts.length !== 1 ? 'S' : '') + '</p>' +
      '<div class="a-concepts-grid">' + parts.map(function (p) {
        return '<div class="wp-card wp-' + p.type + '">' +
          '<div class="wp-top"><span class="wp-part">' + p.part + '</span><span class="wp-type">' + TYPES[p.type] + '</span></div>' +
          '<div class="wp-meaning">' + p.meaning + '</div>' +
          '<div class="wp-ex">' + p.examples + '</div></div>';
      }).join('') + '</div>';
  }

  window.SBWordParts = { list: list, html: html, typeName: function (t) { return TYPES[t]; } };
})();
