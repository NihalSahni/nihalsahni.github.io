// ── Study topics ─────────────────────────────────────────────────────────────
// Sorts every question, topic card and flashcard into study topics by looking
// for words in its text, so new questions added to question.js are sorted
// automatically. Anything that matches nothing lands in "Other", so no question
// is ever hidden.
//
// To fix a question that lands in the wrong topic, edit the word lists below.
// Lists are regular expressions: "|" means "or", "\b" means "start of a word".
//
// Also holds the topic picker used by Practice, Buzzer, Online, Browse,
// Printable Test and the study pages. Load it after question.js.
(function () {
  var TOPICS = {
    Biology: [
      ['cells', 'Cells & Organelles', /\b(cells? (wall|membrane|theory|structure)|organelle|mitochondri|ribosom|nucleol|nucleus|golgi|lysosom|vacuole|endoplasmic|cytoskelet|cytoplasm|microtubul|centriol|flagell|cilia|plasma membrane|phospholipid|osmosis|diffusion|osmotic|hypertonic|hypotonic|isotonic|endocytosis|exocytosis|phagocyt|eukaryot|prokaryot|aquaporin|active transport|signal transduction|stem cell|plasmodesma|gap junction|desmosome|tight junction|peroxisome|chloroplast|apoptosis|cell cycle|mitosis|cytokinesis|interphase|metaphase|anaphase|prophase|telophase|spindle|osmoregul)/gi],
      ['genetics', 'Genetics & DNA', /\b(gene\b|genes\b|genetic|genom|genotyp|phenotyp|allele|chromosom|chromatid|DNA|RNA|mRNA|tRNA|codon|nucleotide|nucleic|transcription|translation|heterozyg|homozyg|dominant|recessive|mendel|punnett|inherit|hered|mutation|meiosis|crossing over|karyotyp|plasmid|CRISPR|PCR|polymerase|histone|operon|intron|exon|hardy-weinberg|sex-linked|x-linked|hemophilia|barr bod|epigen|dihybrid|monohybrid|trisomy|down syndrome|carrier|offspring|helix|purine|pyrimidine|adenine|guanine|cytosine|thymine|uracil|biotechnology|haploid|diploid|gamete|homologous chrom)/gi],
      ['biochem', 'Biochemistry & Metabolism', /\b(enzym|protein|amino acid|peptide|carbohydrate|lipid|glucose|glycogen|starch|cellulose|ATP|NADH|FADH|glycoly|krebs|citric acid|electron transport|cellular respiration|fermentation|lactic acid|photosynth|calvin|chlorophyll|light reaction|rubisco|fatty acid|steroid|cholesterol|triglycerid|saccharid|sucrose|lactose|monomer|macromolec|metaboli|anaerobic|aerobic|substrate|catalyst|vitamin|thylakoid|stroma|disulfide|sugar|fats?\b|calorie|nutrient|dietary)/gi],
      ['human', 'Human Body', /\b(heart|cardiac|atri(um|a)|ventricle|aort|arter|vein|capillar|blood|hemoglobin|platelet|plasma\b|lung|alveol|trachea|bronch|diaphragm|kidney|nephron|urin|bladder|liver|bile|gall|pancrea|stomach|intestin|duoden|esophag|digest|saliva|mouth|teeth|tooth|tongue|brain|cerebr|cerebell|hypothalam|pituitar|medulla|neuron|nerve|nervous|synap|axon|dendrit|neurotransmit|acetylcholine|dopamine|serotonin|spinal|reflex|muscle|muscular|tendon|ligament|cartilage|bone|skelet|skull|femur|tibia|vertebra[el]|joint|collagen|skin\b|epidermis|dermis|melanin|hormone|endocrine|insulin|glucagon|thyroid|adrenal|cortisol|estrogen|testosterone|progesterone|immun|antibod|antigen|lymph|b[- ]cell|t[- ]cell|vaccin|allerg|inflamm|eye|retina|cornea|lens|cochlea|ears?\b|pregnan|uter|ovar|placenta|fetus|embryo|sperm|human (body|organ)|body temperature|homeostasis|spleen|appendix|disease|diabetes|anemia|scurvy|rickets|patella|scapula|fibula|malleus|knee|hearing|organ of corti|excret|respiratory|circulatory|sensory|organ system|tissue)/gi],
      ['microbes', 'Microbes, Viruses & Fungi', /\b(bacteri|virus|viral|virion|retrovir|bacteriophage|phage|HIV|influenza|prion|pathogen|antibiotic|penicillin|microb|microorganism|archae|protist|protozoa|amoeba|parameci|euglen|alga|diatom|plasmodium|malaria|fung|yeast|mushroom|molds?\b|hypha|mycel|mycorrhiz|lichen|gram[- ](positive|negative|stain)|cocc|bacill|spirill|slime mold|peptidoglycan|capsid|chitin|dinoflagell|kelp|tubercul|cholera)/gi],
      ['plants', 'Plants', /\b(plant|leaf|leaves|root|stem\b|stems\b|xylem|phloem|stoma(ta|tal)?\b|guard cell|transpir|flower|petal|sepal|stamen|pistil|carpel|anther|pollen|pollinat|seed|fruit|angiosperm|gymnosperm|conifer|bryophyte|moss|fern|monocot|dicot|cotyledon|auxin|gibberell|cytokinin|ethylene|abscisic|phototrop|gravitrop|thigmotrop|photoperiod|meristem|cambium|trees?\b|vascular (plant|tissue|bundle|cambium)|germinat|sporophyte|gametophyte|tracheid|cuticle|CAM\b|C4\b|endosperm|bark|tuber|legume|deciduous|cactus)/gi],
      ['animals', 'Animals & Classification', /\b(animal|mammal|marsupial|monotreme|reptil|amphibi|bird|fish|shark|insect|arthropod|arachnid|spider|crustac|mollus|cephalopod|octopus|squid|echinoderm|starfish|sea star|cnidar|jellyfish|coral|sponge|porifera|annelid|earthworm|worm|nematod|platyhelm|flatworm|chordat|vertebrates?\b|invertebrat|notochord|exoskelet|metamorph|larva|frog|snake|whale|bat\b|taxonom|classif|phyl(um|a)\b|kingdom|genus|species name|binomial|linnae|domain|phyla\b|aves\b|anura\b|tetrapod|leech|parthenogen|oviparous|viviparous|ovoviviparous|echolocat|conditioning|hibernat|migrat|nocturnal|diurnal|clade|cladogram|phylogen|symmetry|coelom|ectotherm|endotherm|cold-blooded|warm-blooded|primate|gills?|feather|snail|clam|butterfl|crab|lobster|swim bladder|protostome|deuterostome|behavior|imprinting|habituation)/gi],
      ['ecology', 'Ecology & Environment', /\b(ecolog|ecosystem|food (web|chain)|trophic|producer|consumer|decompos|herbivor|carnivor|omnivor|predat|prey|parasit|mutualis|commensal|symbio|niche|habitat|biome|tundra|taiga|savanna|rainforest|rain forest|desert|grassland|succession|pioneer|population|carrying capacity|biomass|keystone|invasive|biodivers|conservation|nitrogen (cycle|fix)|carbon cycle|nitrif|denitrif|eutroph|pollut|biosphere|abiotic|biotic|competitive exclusion|r-select|k-select|estuar|wetland|biomagnif|detritiv|autotroph|heterotroph|chemotroph|community|pelagic|benthic)/gi],
      ['evolution', 'Evolution', /\b(evol|natural selection|darwin|adaptation|speciation|fossil|common ancestor|homologous (struct|organ)|homologous|analogous|vestigial|genetic drift|bottleneck|founder effect|gene flow|sexual selection|coevol|convergent|divergent|fitness|allopatric|sympatric|punctuated|mimicry|extinct|endosymbio|gal[aá]pagos|lamarck|artificial selection|stabilizing selection|disruptive selection|directional selection|camouflage|warning color|stabilizing|reproductive isolation|hybrid sterility|miller-urey|hominid|homo (sapiens|erectus|habilis)|neandert)/gi]
    ],
    Chemistry: [
      ['atoms', 'Atoms & Electrons', /\b(atomic (structure|number|mass|model|theory|radi)|proton|neutron|electrons?\b|isotop|orbital|quantum number|electron config|valence|subatomic|nucleus|bohr|rutherford|thomson|dalton|millikan|hund|pauli|aufbau|heisenberg|isoelectronic|emission spectr|atomic spectra|flame test|paramagnet|diamagnet|unpaired|spectroscop|mass number|energy level|[1-7][spdf]\b|ground state|excited state)/gi],
      ['periodic', 'Periodic Table & Elements', /\b(periodic|elements?\b|halogen|noble gas|alkali|alkaline earth|transition metal|metalloid|nonmetal|lanthan|actinid|electronegativ|ionization energ|electron affinity|atomic radi|group \d|mendeleev|chalcogen|symbol|metals?\b|allotrop|rare earth|alloy|semiconductor|most abundant|bronze|brass|steel|liquid at room)/gi],
      ['bonding', 'Bonding & Molecular Shape', /\b(bond|covalent|ionic|lewis|VSEPR|hybridi[sz]|molecular (geometr|shape|orbital)|dipole|polar|nonpolar|van der waals|london|intermolecular|lone pair|octet|resonance|trigonal|tetrahedral|octahedral|linear geometry|bent\b|pyramidal|sigma|pi bond|crystal|lattice|formal charge|bond angle|coordination|ligand|chelat|surface tension|capillary|viscosity|network solid)/gi],
      ['naming', 'Compounds & Formulas', /\b(chemical (formula|name)|formula (of|for)|nam(e|ing) (of|for)? ?(the )?(ionic |chemical )?compound|IUPAC|polyatomic|empirical formula|molecular formula|percent composition|nitrate|sulfate|carbonate|phosphate|chlorate|ammonium|oxidation (state|number)|cation|anion|mixture|heterogeneous|homogeneous|pure substance|chromatograph|distill|filtration|centrifug|separat|compounds?\b|what is the charge|formula)/gi],
      ['reactions', 'Reactions & Stoichiometry', /\b(stoichiometr|moles?\b|molar mass|avogadro|limiting (reactant|reagent)|percent yield|theoretical yield|balanc|coefficient|combustion|synthesis|single[- ](replace|displace)|double[- ](replace|displace)|decomposition|precipitat|reactant|chemical (reaction|change|equation|propert)|physical (change|propert)|products? of the|conservation of mass|law of (definite|multiple|conservation)|burn|grams of|spectator|net ionic|rust)/gi],
      ['gases', 'Gases & States of Matter', /\b(gas law|ideal gas|boyle|charles|gay-lussac|avogadro's (law|hyp)|graham|effusion|partial pressure|STP|standard temperature|states? of matter|phase|melting|boiling|freez|sublim|deposition|condens|evaporat|vapor|triple point|critical point|plasma\b|supercritical|liquid|solids?\b|kinetic molecular|pressure|volume of (a |the )?gas|gases|density|brownian|amorphous)/gi],
      ['solutions', 'Solutions', /\b(solution|solute|solvent|solub|molarity|molality|molar\b|dilut|concentrat|saturat|supersaturat|colligative|colloid|suspension|emulsion|tyndall|aqueous|electrolyte|dissol|miscib|immiscib|boiling point elevation|freezing point depression|raoult|osmotic|ksp|parts per|hard water|van't hoff)/gi],
      ['acids', 'Acids & Bases', /\b(acids?\b|acidic|acidity|bases?\b|basic solution|pH\b|pOH|pKa|Ka\b|buffer|titrat|neutraliz|br[oø]nsted|lowry|arrhenius (acid|base)|lewis (acid|base)|indicator|phenolphthalein|litmus|conjugate|hydronium|hydroxide|amphoter|alkaline\b(?! earth)|antacid|vinegar|henderson|equivalence point|polyprotic|diprotic)/gi],
      ['energy', 'Thermochemistry & Kinetics', /\b(enthalp|entrop|gibbs|free energy|exotherm|endotherm|heat|calorimet|specific heat|hess|spontane|kinetics|rate (law|constant|of (a |the )?reaction)|reaction rate|rate-determining|activation energy|catalys|half-life|first[- ]order|second[- ]order|zero[- ]order|equilibri|le ch[aâ]telier|reaction quotient|reversible|thermodynamic|temperature|joules|kilojoules|collision theory|transition state|bond energy|absolute zero|kelvin)/gi],
      ['electro', 'Redox & Electrochemistry', /\b(redox|oxidiz|oxidation|oxidant|reduc(ed|tion|ing agent)|electrochem|electroly(sis|tic)|galvanic|voltaic|anode|cathode|battery|batteries|cell potential|nernst|faraday|electroplat|corrosion|salt bridge|galvaniz|half-reaction|reduction potential|electromotive)/gi],
      ['organic', 'Organic Chemistry', /\b(organic|hydrocarbon|alkane|alkene|alkyne|alcohol|ethanol|methanol|aldehyde|ketone|ester|ether|carboxyl|amine|amide|aromatic|benzene|isomer|functional group|polymer|plastic|methane|ethane|propane|butane|pentane|hexane|heptane|octane|ethylene|acetylene|acetone|chiral|enantiomer|racemic|substitution|elimination|SN1|SN2|nucleophil|electrophil|diels|grignard|markovnikov|saponif|carbon atoms|amino acid|cis\b|trans\b|petroleum|NMR|phenol|toluene|carbocation|nylon|soap|esterif|stereo)/gi],
      ['nuclear', 'Nuclear Chemistry', /\b(radioact|nuclear|alpha (particle|decay|emission)|beta (particle|decay|emission|minus|plus)|gamma|positron|half-life|fission|fusion|electron capture|carbon-14|uranium|plutonium|decay|transmut|binding energy|geiger|radium|curie)/gi],
      ['lab', 'Measurement & Lab Skills', /\b(graduated cylinder|meniscus|beaker|burette?|pipette?|bunsen|crucible|splint|laboratory test|significant (figure|digit)|scientific notation|convert|metric|micrograms?|milligrams?|milliliters? into|extensive property|intensive property|quantitative data|mass spectromet)/gi]
    ],
    Physics: [
      ['motion', 'Motion & Kinematics', /\b(accelerat|velocity|speed|displacement|distance|projectile|free[- ]fall|falls?\b|dropped|thrown|kinematic|terminal velocity|scalar|vector|trajectory|meters per second|travels?\b|motion|how (far|high|long))/gi],
      ['forces', "Forces & Newton's Laws", /\b(force|newton|friction|tension|normal force|inertia|weight|mass\b|weighs|incline|air resistance|drag|centripetal|centrifugal|spring constant|hooke|elevator|pulley|lever|mechanical advantage|simple machine|screw|wedge|equilibrium|free-body|stress|strain|young's modulus|elastic)/gi],
      ['energy', 'Work, Energy & Momentum', /\b(work\b|kinetic energy|potential energy|mechanical energy|conservation of (energy|momentum)|momentum|impulse|collision|collid|power\b|joule|watts?\b|horsepower|conservative|energy|recoil)/gi],
      ['rotation', 'Rotation & Gravity', /\b(torque|angular|rotat|moment of inertia|circular (motion|path|orbit)|centripetal|gravit|kepler|orbit|satellite|escape velocity|radians|center of (mass|gravity)|precess|gyroscop|rolling|rolls|spinning|revolution|period of (a |the )?(planet|satellite|orbit)|coriolis|planet)/gi],
      ['waves', 'Waves & Sound', /\b(waves?\b|wavelength|frequenc|amplitude|sound|doppler|decibel|resonan|harmonic|pitch|ultrasound|ultrasonic|infrasonic|interference|standing wave|node|antinode|pendulum|oscillat|hertz|transverse|longitudinal|echo|sonic|beats?\b|string|overtone|damp|loudness|acoustic|vibrat)/gi],
      ['light', 'Light & Optics', /\b(light|optic|lens|mirror|refract|reflect|diffract|polariz|prism|focal|image|snell|index of refraction|total internal|laser|color|infrared|ultraviolet|x-?ray|microwave|radio wave|electromagnetic (spectrum|wave|radiation)|visible|photon|dispersion|telescope|microscope|virtual|concave|convex|double[- ]slit|young's|brewster|rayleigh scatter|gamma ray|luminous|candela|lumen|fiber)/gi],
      ['electricity', 'Electricity & Circuits', /\b(electric|circuit|current|voltage|volts?\b|resist(or|ance|ivity)|ohm|ampere|amps?\b|capacit|coulomb|charge|kirchhoff|series|parallel (circuit|resist|plate|capac)|in parallel|battery|semiconductor|diode|transistor|insulator|conductor|static electric|superconduct|farad|electrostatic|gauss|dielectric|wire|LED\b|potential difference|kilowatt)/gi],
      ['magnetism', 'Magnetism', /\b(magnet|solenoid|faraday's law|lenz|induct|induced|tesla|weber|transformer|generator|motor\b|hall effect|ferromagnet|right[- ]hand rule|lorentz force|biot|ampere's law|cyclotron|maxwell|eddy|henry|curie temperature)/gi],
      ['heat', 'Heat & Thermodynamics', /\b(heat|temperature|thermal|thermodynam|entrop|carnot|conduction|convection|radiation|blackbody|specific heat|latent|adiabatic|isothermal|isobaric|isochoric|kelvin|celsius|fahrenheit|absolute zero|ideal gas|calorie|expansion|expand|thermometer|stefan|wien|gas(es)?\b|enthalp|melt|boil|freez|phase change|engine|refrigerator|internal energy|insulat)/gi],
      ['fluids', 'Fluids & Pressure', /\b(fluid|pressure|buoyan|archimedes|bernoulli|pascal|densit|float|sink|submerged|viscos|laminar|turbul|reynolds|hydraulic|hydrostatic|barometer|manometer|venturi|surface tension|capillary|specific gravity|atmospheres|poiseuille|lift|airfoil|continuity)/gi],
      ['modern', 'Modern & Nuclear Physics', /\b(quantum|photoelectric|planck|einstein|relativ|time dilation|length contraction|lorentz (factor|contraction|transf)|speed of light|quark|lepton|boson|hadron|baryon|meson|muon|neutrino|fermion|gluon|antimatter|antiparticle|positron|standard model|higgs|strong (nuclear )?force|weak (nuclear )?force|fundamental force|radioact|half-life|alpha (particle|decay)|beta (particle|decay)|fission|fusion|nuclear|nucleus|uncertainty principle|heisenberg|schr[oö]dinger|de broglie|wave function|bohr|compton|particle accelerator|collider|electron\b|proton|neutron|atom\b|atoms\b|atomic|string theory|dark (matter|energy))/gi],
      ['units', 'Measurement & Experiments', /\b(experiment|independent variable|dependent variable|control group|double[- ]blind|hypothes|precise|accura|SI (base |derived )?units?|units? of|SI base|dimension|significant|scientific notation|metric|micrometer|caliper|order of magnitude|prefix|convert|fundamental unit|what units?|measure[sd]? in|instrument)/gi]
    ],
    EarthSpace: [
      ['rocks', 'Rocks & Minerals', /\b(rock|mineral|igneous|sediment|metamorph|granite|basalt|limestone|sandstone|shale|marble|slate|gneiss|schist|quartz|feldspar|mica|calcite|halite|gypsum|talc|mohs|hardness|luster|streak|cleavage|fracture|crystal|obsidian|pumice|silicate|ore\b|ores\b|gem|diamond|corundum|olivine|pyrite|hematite|magnetite|foliat|clast|conglomerate|breccia|intrusive|extrusive|felsic|mafic|bowen|lithif|dolomite|hornblende|amphibole|pyroxene|evaporite|coal|batholith|dike)/gi],
      ['tectonics', 'Plate Tectonics & Earthquakes', /\b(plate|tectonic|continental drift|wegener|pangaea|pangea|gondwana|subduct|convergent|divergent|transform|seafloor spreading|sea-floor|mid-ocean|mid-atlantic|rift|fault|earthquake|seism|epicenter|richter|mercalli|p[- ]waves?|s[- ]waves?|moment magnitude|mountain|orogen|himalaya|fold|anticline|syncline|isostas|trench|san andreas|focus of)/gi],
      ['volcanoes', "Volcanoes & Earth's Interior", /\b(volcan|magma|lava|caldera|erupt|pyroclast|lahar|hot ?spot|hawaii|geyser|shield|cinder|stratovolcano|composite|mantle|outer core|inner core|earth's (core|crust|interior|layers)|core of the earth|crust|lithospher|asthenospher|mohorovi|moho|magnetic (field|pole)|paleomagnet|geomagnet|geothermal|lehmann|gutenberg|ring of fire|yellowstone)/gi],
      ['surface', 'Landforms, Soil & Erosion', /\b(weathering|erosion|erod|soil|humus|soil horizon|glaci|moraine|drumlin|esker|kame|cirque|fjord|till\b|loess|dune|delta|alluvial|meander|oxbow|river|stream|watershed|drainage|flood ?plain|landslide|mass wasting|creep|slump|mudflow|karst|cave|sinkhole|stalac|stalag|groundwater|aquifer|water table|permeab|porosity|permafrost|abrasion|exfoliat|frost|canyon|valley|topograph|contour|desertif|lakes?\b|deposition|hot spring|artesian|wetland|swamp|mangrove|saltation|aeolian)/gi],
      ['history', 'Fossils & Geologic Time', /\b(fossil|geologic (time|era|period|column)|eon|era\b|epoch|precambrian|cambrian|paleozoic|mesozoic|cenozoic|jurassic|triassic|cretaceous|permian|devonian|silurian|ordovician|carboniferous|pleistocene|holocene|quaternary|tertiary|dinosaur|trilobite|extinct|superposition|unconformit|relative (age|dating)|radiometric|absolute dating|carbon-14|index fossil|stratigraph|strata|cross-cutting|half-li|ice age|paleontolog|stromatolit|amber|uniformitarian|age of (the )?earth|ammonite|hadean|archean|proterozoic)/gi],
      ['weather', 'Weather', /\b(weather\b|cloud|cumul|cirrus|stratus|nimb|rain|snow|hail|sleet|precipitation|thunder|lightning|tornado|hurricane|cyclone|typhoon|anticyclone|front\b|fronts\b|air mass|humid|dew|fog|isobar|isotherm|barometer|anemometer|psychrometer|hygrometer|wind|storm|fujita|saffir|jet stream|pressure system|low[- ]pressure|high[- ]pressure|monsoon|meteorolog|blizzard|frost point|doppler radar|breeze|virga|microburst|forecast|temperature inversion|adiabatic|lapse rate)/gi],
      ['climate', 'Atmosphere & Climate', /\b(atmospher|tropospher|stratospher|mesospher|thermospher|exospher|ionospher|ozone|climate|greenhouse|global warming|carbon dioxide|albedo|coriolis|hadley|trade wind|westerl|easterl|doldrum|horse latitude|el ni[nñ]o|la ni[nñ]a|milankovitch|season|solstice|equinox|latitude|tropic|insolation|aurora|acid rain|smog|air pollut|nitrogen|biome|köppen|koppen|ice core|tilt|rain shadow|convection cell|carbon cycle|aerosol|particulate)/gi],
      ['oceans', 'Oceans & Water', /\b(ocean|sea\b|seas\b|seawater|marine|salinity|tide|tidal|tsunami|gulf stream|gyre|upwelling|thermohaline|thermocline|halocline|pycnocline|continental (shelf|slope|rise)|abyssal|coral|reef|atoll|guyot|seamount|estuar|beach|longshore|rip current|water cycle|hydrolog|evaporat|transpir|freshwater|fresh water|iceberg|benthic|pelagic|hydrothermal vent|ooze|barrier island|coast|wave (base|height)|spit\b|turbidity|bathymetr|seiche|water vapor|ekman)/gi],
      ['solar', 'Solar System', /\b(planet|mercury|venus|mars\b|martian|jupiter|jovian|saturn|uranus|neptune|pluto|dwarf planet|moon|lunar|eclipse|asteroid|comet|meteor|kuiper|oort|solar system|sun\b|sun's|sunspot|solar (flare|wind|mass|cycle|prominence)|photosphere|chromosphere|corona|io\b|europa|ganymede|callisto|titan|triton|enceladus|phobos|deimos|charon|olympus mons|great red spot|ceres|kepler's|orbit|perihelion|aphelion|retrograde|ecliptic|crater|maria\b|terrestrial planet|gibbous|crescent|waxing|waning|nebular hypothesis|roche|lagrang|cassini|sidereal|synodic|occult|galilean|satellite)/gi],
      ['stars', 'Stars, Galaxies & Cosmology', /\b(stars?\b|stellar|galax|milky way|nebula|supernova|neutron star|pulsar|magnetar|black hole|white dwarf|red giant|brown dwarf|red dwarf|supergiant|hertzsprung|h-r diagram|main sequence|spectral (class|type)|luminosity|magnitude|parallax|parsec|light[- ]year|big bang|cosmic|cosmolog|hubble|redshift|red shift|blueshift|quasar|constellation|cepheid|chandrasekhar|event horizon|dark (matter|energy)|universe|cluster|andromeda|polaris|sirius|betelgeuse|binary|globular|zodiac|orion|ursa|exoplanet|t tauri|protostar|proton-proton|CNO|nucleosynth|celestial|declination|right ascension|zenith|interstellar)/gi],
      ['tools', 'Space Missions & Tools', /\b(telescope|spacecraft|space (shuttle|station|probe)|apollo|voyager|rover|curiosity|nasa|astronaut|mission|launched|radar|sonar|GPS|remote sensing|probe|james webb|landsat|map\b|maps\b|longitude|time zone|compass|seismograph|sputnik|interferomet|observatory|date line|juno|galileo|new horizons)/gi]
    ],
    Energy: [
      ['nuclear', 'Nuclear Energy', /\b(nuclear|fission|fusion|uranium|plutonium|thorium|reactor|radioact|radiation|tokamak|stellarator|deuterium|tritium|control rod|moderator|chernobyl|three mile|fukushima|half-life|enrich|breeder|chain reaction|neutron|isotope|alpha|beta (decay|particle)|gamma|critical mass|yucca|ITER|inertial confinement|decay|positron|sievert|rem\b|heavy water|cherenkov|ignition facility)/gi],
      ['fossil', 'Fossil Fuels', /\b(fossil fuel|coal|petroleum|crude|natural gas|\boil\b|gasoline|diesel|fracking|hydraulic fracturing|shale|anthracite|bituminous|lignite|peat|refiner|octane|propane|methane|kerosene|OPEC|barrel|drill|pipeline|keystone|strategic petroleum|tar sand|oil sand|cetane|hydrocarbon|catalytic cracking|jet fuel|clathrate|methane hydrate|kerogen|coke)/gi],
      ['renewable', 'Renewable Energy', /\b(renewable|wind (turbine|power|energy|farm)|wind|turbine|hydroelectric|hydropower|dam\b|dams\b|geothermal|biomass|biofuel|biodiesel|ethanol|tidal|wave (energy|power)|betz|algae|switchgrass|corn\b|cellulosic|feedstock|ocean thermal|OTEC|landfill|sustainab|lignocellul|sugar ?cane)/gi],
      ['solar', 'Solar Power', /\b(solar|photovoltaic|sunlight|silicon|perovskite|band ?gap|heliostat|concentrat(ed|ing) solar|p-n junction|quantum dot|photon|trough|semiconductor|doped|doping|photoelectr|artificial photosynth|light-absorb)/gi],
      ['storage', 'Batteries, Fuel Cells & Vehicles', /\b(batter|lithium|fuel cell|hydrogen (fuel|gas|econ|stor)|hydrogen|energy storage|flywheel|pumped|supercapacitor|capacitor|electric (vehicle|car)|hybrid|regenerative|anode|cathode|electrolyte|electrolysis|electrode|vehicle|cars?\b|automobile|lead-acid|dendrite|fuel econom|mileage|miles per gallon|catalyst|electrocatal)/gi],
      ['electricity', 'Electricity & the Grid', /\b(electric|grid|power plant|generator|transformer|transmission|voltage|volts?\b|currents?\b|kilowatt|megawatt|gigawatt|AC\b|DC\b|circuit|superconduct|power line|smart meter|motor|LED\b|light ?bulb|incandescent|fluorescent|lighting|appliance|resist|baseload|loads?\b|conductor|insulat|magnet|conductiv|wires?\b|ohm|charge\b)/gi],
      ['physics', 'Energy, Heat & Work', /\b(kinetic|potential energy|conservation of energy|thermodynamic|entrop|heat|thermal|efficien|carnot|rankine|engine|temperature|joule|watts?\b|BTU|calorie|quad\b|work\b|chemical energy|mechanical energy|energy (conver|transform|transfer|density|content)|forms? of energy|convection|conduction|insulation|r-value|cogeneration|combined heat|refrigerat|air condition|heat pump|power\b|units?\b|velocity|activation energy|reaction rate|mass\b|kilogram|thermoelectric|friction|spring|force|gravit|exotherm|endotherm|enthalp|pressure|wavelength|frequency)/gi],
      ['environment', 'Climate & Environment', /\b(climate|greenhouse|carbon dioxide|CO2|emission|carbon (capture|sequest|footprint|neutral|tax|cycle|storage|emission)|sequest|global warming|pollut|kyoto|paris agreement|sulfur dioxide|acid rain|smog|mercury|atmospher|ozone|energy star|recycl|environment|cap[- ]and[- ]trade|permafrost|aerosol|soil|ocean|cloud|ecosystem|wetland|sea ice|polar ice|photosynth|contamina|wastewater|groundwater)/gi],
      ['research', 'DOE Labs & Research', /\b(national (lab|accelerator|renewable)|department of energy|DOE\b|\bSLAC|fermilab|argonne|brookhaven|oak ridge|los alamos|livermore|berkeley|sandia|ames lab|jefferson lab|pacific northwest|PNNL|NREL|laborator|researchers|scientists|supercomputer|synchrotron|x-ray|collider|accelerator|quark|nanoparticle|nanotube|graphene|nano|materials?\b|crystal|laser|genom|protein|enzyme|bacteri|neutrino|dark (matter|energy)|higgs|microscop|qubit|quantum|computer|simulation|detector|telescope|plasma)/gi]
    ],
    Math: [
      ['calculus', 'Calculus', /(\b(derivative|differentia|integra(l|t)|limit|calculus|d\/dx|dy\/dx|antiderivative|tangent line|concav|inflection|critical point|maclaurin|taylor|l'h[oô]pital|riemann|converge|diverge|rate of change|instantaneous|continuous|local (max|min)|relative (max|min)|f'|solid of revolution|area (under|bounded|between)|region bounded|slope of the (curve|tangent)|as x approaches|related rates|mean value theorem)|∫|\blim\b)/gi],
      ['probability', 'Probability & Counting', /(\b(probab|chance|odds|dice|die\b|coins?\b|cards?\b|deck|marble|randomly|at random|permutation|combination|how many (different |distinct |distinguishable |unique )?(ways|arrangements|permutations|combinations|committees|outcomes|subsets|handshakes)|arrang|expected value|factorial|independent events|choose|handshake|committee|venn|subset|sets?\b|anagram|union|intersection of (the )?sets|spinner|pascal|binomial)|\d!)/gi],
      ['statistics', 'Statistics & Averages', /\b(mean\b|median|mode\b|range of (the|this)|standard deviation|variance|average|quartile|percentile|histogram|box[- ]plot|outlier|normal distribution|z-score|correlation|data|sample|statistic|bell curve|scatter|interquartile|regression)/gi],
      ['trig', 'Trigonometry', /(\b(sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan)e?(\^|\s|\(|²|-1|\b)|\b(sine|cosine|cosecant|secant of|cotangent|trigonometr|radian|unit circle|law of (sines|cosines)|amplitude|period of|inverse tangent|polar coord|polar)|π\/\d|\bpi over|θ|theta)/gi],
      ['geometry', 'Geometry', /\b(triang|circle|semicircle|circumference|diameter|radius|radii|rectang|square (with|has|is|of side|whose|ABCD|inscribed)|area|perimeter|volume|surface area|polygon|pentagon|hexagon|octagon|decagon|dodecagon|\w+hedron|trapezoid|parallelogram|rhomb|kite|quadrilateral|angle|perpendicular|parallel|hypotenuse|pythagor|sphere|spher|cylinder|cone\b|cube (with|has|is|of|whose)|cube's|prism|pyramid|diagonal|chord|arc\b|sector|inscribed|circumscribed|similar (triang|figure|polygon|solid)|congruent|bisect|altitude|centroid|incenter|circumcenter|orthocenter|vertices|side length|sides\b|edge|faces|geometr|symmetr|rotat|reflect|legs\b|isosceles|equilateral|scalene|euler's formula|degrees|tessellat|ladder)/gi],
      ['coordinate', 'Lines, Graphs & Conics', /\b(slope|intercept|coordinate|graph|parabola|ellipse|hyperbola|conic|vertex|asymptote|midpoint|distance between (the )?(points|two points)|equation of (the |a )?(line|circle|parabola|ellipse)|line (that|passing|through|with|perpendicular|parallel)|lines?\b|quadrant|x-axis|y-axis|directrix|focus|foci|eccentricity|plane\b|xy-plane|points?\b|origin\b|cartesian|transformation|translat|axis)/gi],
      ['sequences', 'Sequences & Series', /\b(sequence|series|arithmetic (sequence|progression|mean)|geometric (sequence|series|progression|mean)|fibonacci|\d+(st|nd|rd|th) term|next (term|number)|common (ratio|difference)|sum of the (first|infinite|integers)|recursive|sigma|pattern|harmonic|first (\d+|\w+) (positive |odd |even )*(integers|numbers|terms|primes|multiples))/gi],
      ['numbers', 'Number Theory', /\b(prime|factors? of \d|prime factor|divisor|divisib|greatest common|least common|GCF|GCD|LCM|multiple|remainder|modul(o|us|ar)|\bmod\b|digit|integers?\b|base[- ](\d|two|three|four|five|six|seven|eight|nine|ten|sixteen)|binary|hexadecimal|octal|perfect (square|cube|number)|even (number|integer)|odd (number|integer)|consecutive|roman numeral|irrational|rational number|whole number|natural number|relatively prime|composite|palindrom|twin prime)/gi],
      ['advanced', 'Matrices, Vectors & Complex Numbers', /\b(matri(x|ces)|determinant|vector|dot product|cross product|eigen|identity matrix|transpose|complex (number|plane|conj)|imaginary|conjugate|i\^|i squared|modulus|de moivre|magnitude|orthogonal|unit vector|scalar|trace of|\d+i\b|\([^)]*\bi\))/gi],
      ['algebra', 'Algebra & Functions', /(\b(solve|solutions?\b|equation|expression|simplif|factor(ed|ing)? |factor\b|polynomial|quadratic|cubic|root|roots\b|zeros?\b|discriminant|binomial|expand|system of|inequalit|absolute value|function|inverse|domain|variable|linear|log\b|logarithm|ln\b|exponent|f\(x|g\(x|f of|value of x|for x|what is x|x\^|if x|in terms of|completing the square|vary|varies|coefficient|remainder theorem|synthetic|terms of)|\blog|x²|x\^|\dx\b)/gi, true],
      ['arithmetic', 'Arithmetic, Percents & Word Problems', /(\b(percent|fraction|decimal|ratio|proportion|scientific notation|order of operations|evaluate|round|sum of|product of|quotient|difference|square root|cube root|squared|cubed|how (many|much|long|far|fast|old)|cost|price|dollars?|cents?|interest|discount|sale|tax|miles|mph|per hour|hours|minutes|convert|estimate|add|subtract|multipl|divide|times|plus|minus|repeating|mixed number|speed|rates?\b|years old|ages?\b|height|reciprocal|multiplicative inverse|gallon|pounds|feet|inches|significant figures|units?\b)|%|\$|√|\d\s*[-+×*÷\/^]\s*\d)/gi, true]
    ]
  };

  // Questions the word lists get wrong, sorted by hand. Each entry is the start
  // of a question, under the topic id(s) it belongs to ("a+b" means both).
  var FIXES = {
    Biology: {
      'animals': [
        "The human body is most commonly described as",
        "Sharks and salmon have evolved different adap",
        "During the life-cycle of amphibians, which is",
        "Sharks belong to the class Chondrichthyes bec",
        "Homo sapiens is the scientific name for which",
        "Which of the following animals feeds by stand",
        "How many chambers are in the hearts of most r",
        "Which of the following is a structural adapta",
        "Which of the following could be considered a",
        "In protostomes, what structure does the blast",
        "Brine shrimp are able to survive in wide rang",
        "Which of the following animals would have the",
        "Whether cleavage is holoblastic or meroblasti",
        "Tapeworms can infect the human digestive trac",
        "What is the name of the major excretory organ",
        "Which of the following organisms possesses a",
        "Some herbivores, such as rabbits and horses,",
        "Fruit flies are common in homes, restaurants,",
        "When larvae emerge from fruit fly eggs, where",
        "Bioluminescence is light originating in an or",
        "Which of the following is the porcupine's pri",
        "Chemoreceptors would likely be involved in se",
        "What part of an egg functions to store nutrie",
        "Which of the following organisms contains the",
        "How many chambers does the heart of a shark h",
        "From the OUTSIDE to the INSIDE, name the 3 em",
        "Give the common name of a family of large Asi",
        "If a student were to analyze the liquid in th",
        "What is the common name of the group of marin",
        "what mammalian order are dogs a part of?",
        "To study fuel and water use by migrating bird"
      ],
      'biochem': [
        "Which of the following organisms cannot perfo",
        "What environmental condition is mandatory for",
        "Lecithin is an example of which of the follow",
        "Which of the following would BEST describe th",
        "By mass, what three elements are the most abu",
        "What is the highest level of protein structur",
        "The acronym NAD stands for what phrase?",
        "What is the term for the process of securing",
        "From what protein is gelatin, which is used a",
        "Metallothionein is a protein that has been en"
      ],
      'biochem+human': [
        "Identify all of the following three compounds"
      ],
      'biochem+microbes': [
        "Which of the following is an example of chemo"
      ],
      'cells': [
        "Plant cells differ from animal cells in that",
        "What is the most abundant molecule found in t",
        "Which of the following is the closest synonym",
        "Which scientist is credited with discovering",
        "What outer structure possessed by plant cells",
        "What type of microscope did van Leeuwenhoek u",
        "A blood cell is placed into a salt solution a",
        "In what state will a plant cell be if placed",
        "Ducks have webbed feet while chickens do not.",
        "You are using a light microscope to look at c",
        "A cell's surface protein pump stops working w",
        "Identify all of the following three statements that are true regarding lyso",
        "If you are looking at a specimen with a compo",
        "By name or number, which of the following inf",
        "What is the name of the barrier that surround",
        "By what process does a mother cell split into",
        "What will occur to an animal cell if it is pl",
        "What specific type of microscopy passes a bea",
        "Cadherins are components of what type of cell",
        "Which of the following is NOT a basis for ass"
      ],
      'cells+genetics': [
        "What is the term for the granular material in"
      ],
      'cells+plants': [
        "Which of the following statements is true of"
      ],
      'ecology': [
        "Which of the following terms best describes g",
        "Several species of birds feed on ectoparasite",
        "A sea star would NOT be found in which of the",
        "What is the ultimate energy source for nearly",
        "Which of the following is an example of a foo",
        "What is the term used to describe organisms t",
        "In newly-saturated soils, which of the follow",
        "Most shelled organisms in the ocean make thei",
        "Which of the following is NOT a characteristi",
        "What is the layer just below the canopy in th",
        "Most mammals are able to eat both plants and",
        "How might fertilizer runoff from a farm affec",
        "Which of the following combinations of nutrie"
      ],
      'evolution': [
        "Stromatolites have been used to study the age",
        "In population genetics, what term is used to",
        "Two or more structures are said to be homolog",
        "An adaptation is any kind of modification in",
        "Identify all of the following three structure",
        "Which of the following best describes the rea"
      ],
      'genetics': [
        "Feather color in chickens can be a codominant",
        "How many autosomes are in a normal nucleated",
        "People with insulin-dependent diabetes are no",
        "Which of the following statements best describes the se",
        "Transfer RNA has all of the following charact",
        "Which of the following is NOT a source of new",
        "In part of the Hershey-Chase experiment, phag",
        "In humans, which of the following blood types",
        "Identify all of the following three statements that are true of q",
        "Which of the following pairs of structures bo",
        "In the ABO blood system, if a child has paren",
        "Proto-oncogenes are frequently mutated in can",
        "What is the name for the technique in which D",
        "In prokaryotic DNA replication, what proteins"
      ],
      'human': [
        "What type of cells in mammals serves as the m",
        "In mammals, what cells are responsible for tr",
        "In mammals, what teeth are evolved primarily",
        "What system in a mammalian body is responsibl",
        "Which of the following does the prefix 'ambi'",
        "Rickets is caused by a deficiency of what vit",
        "Myelination of nerves is an adaptation to: W)",
        "Which of the following statements is TRUE reg",
        "What is a common name for adipose tissue?",
        "In order for tropomyosin to be removed from t",
        "The most common form of color blindness resul",
        "In humans, ovulation usually occurs how many",
        "In human nerves, the nerve impulse or message",
        "Which of the following is the MOST common man",
        "Which of the following statements is NOT true about emp",
        "What drug, found in the 1960s to cause birth",
        "In a clinical trial, a pharmacologically-inac",
        "Your body has approximately one million B cel",
        "Identify all of the following three cell type",
        "Order the following four sections of the spin",
        "Identify all of the following three structures that are lymp"
      ],
      'human+microbes': [
        "What common illness is most frequently caused"
      ],
      'microbes': [
        "A diver finds an underwater cave filled with",
        "Which of the following is NOT a difference be",
        "Which of the following best describes how fun",
        "A biologist identifies a new unicellular spec",
        "Many scientists believe viruses represent the",
        "Which of the following is an intracellular pa",
        "A dinoflagellate is responsible for what phen",
        "Basidiomycota is a phylum in what kingdom?",
        "Which of the following BEST describes what th",
        "Euglena are unicellular organisms classified",
        "Chytrid cell walls are supported by what poly",
        "Which of the following is true of virus genom",
        "A long, rope-like structure some bacteria use",
        "Which of the following best describes a lysog",
        "To what phylum do most mushrooms belong?",
        "By number, identify all of the following four",
        "Pasteur advanced the understanding of disease",
        "A scientist wants to use a figure to show the",
        "Which of these organisms get energy directly",
        "Mixotrophic organisms, such as dinoflagellate",
        "What is the ancient type of Archaean metaboli",
        "What infectious particles consist of nucleic",
        "What kingdom primarily contains organisms tha",
        "What is the common name of the unicellular or",
        "The gram stain can be used to distinguish bet",
        "What is the one type of infectious agent that",
        "Tetanus is a disease caused by what genus of"
      ],
      'plants': [
        "What force allows the xylem to transport wate",
        "What plant vascular system transports nutrien",
        "Which of the following plant phyla has the mo",
        "What is the term for the organic substance th",
        "Some plants are able to adapt to normally tox",
        "Based on the formation of a phragmoplast, whi",
        "Identify all of the following three organisms that are part",
        "Place the following four structures in order",
        "What plant ground tissue type performs a majo",
        "Which of the following plants traps and diges",
        "What is the scientific name for the basic cel",
        "Epiphytes primarily obtain water and nutrient",
        "Which of the following types of plant cell ti",
        "What botany term is used to describe horizont",
        "Liverworts are a part of which nonvascular pl"
      ],
      'animals+genetics': [
        "Which of the following mammals has the greate"
      ],
      'cells+evolution': [
        "Scientists believe that the chloroplast was o"
      ],
      'biochem+plants': [
        "What polymer is the primary component of the"
      ],
      'genetics+microbes': [
        "Which of the following is the term for the tr"
      ],
      'animals+evolution': [
        "Moths have evolved high-frequency hearing as"
      ]
    },
    Physics: {
      'electricity': [
        "Regarding computer technology, which of the f",
        "What makes a material a good insulator? W) Ha",
        "If a 20 watt computer monitor is left on 5,00",
        "How many kilowatt-hours do you use annually i",
        "Identify all of the following three statements that are true of e",
        "The two leaves of an electroscope repel each",
        "Billions of tiny ice crystals rub together to",
        "An electron is released in space in an electr",
        "Rank the following three substances in order",
        "Which of the following is NOT commonly though",
        "The difference in potential energy per unit o",
        "Capacitance is inversely related to which of",
        "A positive and negative charge are initially"
      ],
      'energy': [
        "As a spring is compressed, which of the follo",
        "In kilogram-meters per second, what is the mo",
        "Rank the following three objects in terms of",
        "Name two forms of potential energy.",
        "The product of mass and velocity would most c",
        "How much work is done in holding a steel bloc",
        "The potential energy stored in a spring is pr",
        "The kinetic energy of an object is which of t",
        "Which of the following can be said about a si",
        "A certain particle has a potential energy of",
        "Kate pushes a box 3 meters horizontally by ap",
        "You pull on a 400-newton sled with a rope tha",
        "Bill pulls a sled with 10 newtons of force us",
        "You are running on a flat road at a constant",
        "An 80 kilogram hockey player is skating towar",
        "A 1500-kilogram car requires the engine to pr",
        "According to thermodynamics, whenever energy",
        "An object has a mass of 3 kilograms and a for",
        "What is the momentum, in newton seconds, of a",
        "As the spring constant (k) of a spring increa",
        "Using 9.8 meters per second squared for g and",
        "Under which of the following conditions is the mom",
        "A model truck with a mass of 1.0 kilogram is",
        "Ryan, who weighs 150 pounds, and Kate, who we",
        "A spring with spring constant k = 200 Newtons",
        "A skateboarder is travelling down a quarter-c",
        "In a several step production process, the eff",
        "A 10,000-kilogram truck is rolling at 2 meter",
        "How much elastic energy, in joules, is stored",
        "What physical quantity is defined as force in",
        "A particle undergoes a net force F of t = 3t^"
      ],
      'fluids': [
        "Which of the following is the least dense at",
        "What is the mass, in grams to the nearest who",
        "Order the following 3 liquids from the one wi",
        "Pascal's principle states that applied forces",
        "What physical property of a substance measure",
        "Pressure is defined as: W) Force divided by u",
        "A ballerina weighs 500 newtons and is wearing",
        "Identify all of the following three statements that are true of s",
        "A basin of water is connected to two vertical",
        "The plunger of a water-filled hypodermic syri",
        "Providing your answer to two significant figu",
        "An aspiring science student has a quantity of",
        "Which of the following is NOT a type of vacuu"
      ],
      'forces': [
        "What is the term for the tendency for an obje",
        "What is the mass, in grams, of a 1 kilogram o",
        "Identify all of the following three statements that are true of f",
        "Which one of the following terms is used to i",
        "The acceleration of two different masses conn",
        "Two 6-kilogram masses are connected by a spri",
        "A large water rocket is in the process of tak",
        "Although in many respects difficult to define",
        "What specific law of motion most directly imp",
        "A child is holding a string with a yo-yo dang",
        "When a girl wearing roller blades throws a ba",
        "A linear spring is hung from the ceiling. Whe",
        "The NASA \"Vomit Comet\" allows passengers to f"
      ],
      'heat': [
        "Which of the following materials is the best",
        "What is the term for the heat required to cha",
        "Water has a high specific heat capacity due i",
        "What is the MOST common term for the type of",
        "Which of the following thermodynamic properti",
        "Which of the following equations describes th",
        "What is the term for the useful work that can",
        "Rank the following three entities in order of",
        "What is the term for the point on a pressure-"
      ],
      'light': [
        "Which of the following best explains why clou",
        "Which of the following is closest to the spee",
        "In CFL light bulbs, what is the name for the",
        "Identify all of the following three quantities that are comp",
        "In a vacuum, all photons have the same: W) Sp",
        "What would be the effect on an x-ray passing",
        "Which of the following does NOT represent a t",
        "An unpolarized electromagnetic plane wave is",
        "In 1868, observers of a solar eclipse first n",
        "Two light waves travel the same distance of 6",
        "What is the name given to light produced when"
      ],
      'light+waves': [
        "Which of the following is NOT an example of a",
        "If light is passed through two pin holes and",
        "Which of the following wave types has the lon",
        "Identify all of the following three statements that are true of l"
      ],
      'magnetism': [
        "Which of the following best describes the mag",
        "Which of the following represents one advanta",
        "A mass spectrometry experiment is performed w",
        "What force does a charged particle moving thr",
        "Which of the following subatomic particles wi",
        "Metal detectors function by using an alternat",
        "Changing which of the following will NOT resu",
        "A positively charged particle is traveling in",
        "Hans Oersted demonstrated that an electric cu"
      ],
      'modern': [
        "Einstein concluded that E = mc2. Which of the",
        "Which of the following subatomic particles ar",
        "Carbon-14 emits beta radiation and decays wit",
        "What scientist first proposed that energy is",
        "J.J. Thomson won the Nobel Prize in Physics f",
        "In a photoelectric experiment, if the intensi",
        "What effect describes the inelastic scatterin",
        "Assuming h = 6.63 × 10^-34 joule seconds, wha",
        "Given that it relates the energy of a photon",
        "Carbon-10 has a half-life of approximately 19",
        "The grand unified theory joins together all o",
        "What is the ratio of the speed of gravitation",
        "By name or number, identify all of the follow",
        "What is the electric charge of the particle t",
        "What type of elementary particle is thought n",
        "The idea that energy is quantized in order to",
        "What subatomic particle was discovered by J.J",
        "In the excitation of metal ions by light, lig",
        "Which of the following is TRUE of the wave mo",
        "Observations made with LIGO mark the dawn of",
        "What type of radiation is associated with the",
        "Rank the following three objects in terms of increasing de B",
        "What is the term for the positively charged n",
        "Radon is primarily produced naturally on Eart",
        "What is the electric charge and mass of the c",
        "The 2011 Nobel Prize in Physics was awarded f",
        "If the atomic mass of carbon-12 is exactly 12",
        "The emission of helium nuclei refers to which",
        "The atomic matter converted into energy by th",
        "A box of proper length l, proper width w, and",
        "A 100 meter spaceship moves past you with spe",
        "The uranium-238 decay series terminates at th"
      ],
      'motion': [
        "During a head-on car collision, what physical",
        "Which of the following is NOT true? W) A spri",
        "Identify all of the following three quantities that are vect",
        "A colleague explaining the results of an expe"
      ],
      'rotation': [
        "In newtons with one significant figure, what",
        "Unlike momentum, angular momentum is not simp",
        "Which of the following physical quantities is",
        "Some scientists have predicted the melting of",
        "For a small ball at the end of a string, calc",
        "What are the two kinds of motion displayed by",
        "How does the center of mass of an object chan",
        "Indicate, by number, all of the following qua",
        "What is the mass, in kilograms, of a 2 kilogr",
        "What is the MOST common term for the inwardly",
        "If the Sun had the same mass but one-half its",
        "Identify all of the following three quantities that are cons",
        "A wheel spinning at a rate of 20 revolutions",
        "Imagine that you tie a ball on the end of a l",
        "Providing your answer to the nearest hundredt",
        "A curve banked at 45° has a radius of 62.5 me",
        "A projectile is launched tangentially to the",
        "The orbit of Mercury has a semi major axis of",
        "The wheels of a rollercoaster car are attache",
        "Measured in newtons, what is the magnitude of",
        "Which of the following uniform solids will ac",
        "On Earth, Mera weighs 27 pounds. On a newly-d"
      ],
      'units': [
        "The length of a meter was re-defined in 1983",
        "Suppose you measured the voltage of a fully-c",
        "If you were to design an experiment to see ho",
        "What is the SI base unit for luminous intensi",
        "Name all of the following 4 units of the inte",
        "Which of the following is closest to the heig",
        "A cubic centimeter of water has a mass of alm",
        "Arrange the following 3 choices in INCREASING",
        "Name all of the following 4 choices that are",
        "Convert 5 meters per second to kilometers per"
      ],
      'waves': [
        "What property of sound is most directly respo",
        "Through which of the following mediums does s",
        "Two stones are dropped in a pond and the ripp",
        "By name or number, rank the speed of sound th",
        "A weight is suspended from a string. You pull",
        "A particle that is constrained to travel in o",
        "Consider a spring-mass system that has an ang",
        "Which of the following musical instruments ca",
        "A radio wave has a frequency of 100 megahertz",
        "What principle states that if two waves overl",
        "An ideal pendulum has a period of 1 second. I"
      ],
      'motion+rotation': [
        "On a rolling bicycle wheel, which of the foll"
      ],
      'electricity+magnetism': [
        "Which of the following quantities has an inve"
      ],
      'energy+rotation': [
        "Gravitational potential energy is directly pr"
      ]
    },
    Chemistry: {
      'acids': [
        "A Lewis base is defined as any species that d",
        "In terms of hydronium ion concentration, how",
        "What is the pH of a solution of hydrochloric",
        "The primary anthropogenic cause of acid rain",
        "What is the resulting normality when 10 milli",
        "According to Arrhenius theory, a base produce",
        "In H2SO4 dilute aqueous solution, what is it",
        "A weak acid has a Ka of 1.6 times ten to the",
        "Which of the following is closest to the pKb",
        "Which of the following is the best practice t",
        "According to the Arrhenius theory, an Arrheni",
        "A buffered aqueous system contains 0.02 molar"
      ],
      'acids+bonding': [
        "Which of the following best describes the rol"
      ],
      'atoms': [
        "Identify all of the following three compounds that woul",
        "Which of the following particles in an atom d",
        "When using the periodic chart, what number gi",
        "How many protons does an atom have if it is i",
        "Identify all of the following three statements that are true of m",
        "Match the flame test colors blue, green, and",
        "In a flame test on an unknown compound, the f",
        "What letter designates the lowest energy subs",
        "Which of the following is a common ion? W) Na"
      ],
      'bonding': [
        "Which one of the following 5 atoms can violat",
        "Identify all of the following three compounds that interact mainly via Lond",
        "Identify all of the following four molecules",
        "Which of the following anhydrous compounds ha",
        "What is the bond order of the nitrogen-oxygen",
        "Identify all of the following three compounds that have",
        "Identify all of the following four statements",
        "By name or number, identify all of the follow",
        "What is the hybridization of the carbon atoms",
        "Identify all of the following three compounds that cont",
        "Which of the following compounds has the smal",
        "Which of the following is formed when three a",
        "Identify all of the following three compounds that are",
        "Which of the following is one of the factors",
        "Which of the following is NOT one of the cent",
        "Identify all of the following three compounds that would for",
        "Which of the following best explains why NaCl",
        "How many three-center two-electron bonds are",
        "Rank the following three diatomic molecules i",
        "In degrees, what is the bond angle between th",
        "Identify all of the following three types of orbit"
      ],
      'electro': [
        "Scientists at Brookhaven National Lab are stu",
        "What is the name for the voltaic cells in whi",
        "The lead-acid battery is most commonly found",
        "Molecule A with oxidation number +1 and Molec",
        "Chlorite ions can be reduced by iodide ions t",
        "Which of the following compounds or ions is t",
        "Rank the following three metals in order of i",
        "Specifying the sign, what is the oxidation st",
        "Consider the reduction of ferric oxide with s",
        "What is the oxidation state of nitrogen in ni",
        "When an aqueous solution of copper (II) bromi",
        "What is the oxidation state of copper in Cu2O",
        "Which of the following cells cannot be rechar"
      ],
      'electro+periodic': [
        "Which one of the following five metals would"
      ],
      'energy': [
        "What is the term for a substance that speeds",
        "Consider the reaction of 1 mole of nitrogen g",
        "Which of the following graphs would produce a",
        "What is the term for the minimum energy requi",
        "Identify all of the following three reactions",
        "If one mole of a substance with a molar mass",
        "What energy barrier must a chemical reaction",
        "Rank the following three substances in order",
        "Which of the following is NOT a state functio",
        "A straight line is produced in the graph of t",
        "What is the name of the reaction, commonly us",
        "Identify all of the following three statements concerning en",
        "Identify all of the following three compounds that have a st",
        "Which of the following statements is true regarding a g"
      ],
      'energy+gases': [
        "What type of bond is formed when the change i"
      ],
      'gases': [
        "Which of the following is closest to the rati",
        "What is the name of the principle that states",
        "A beaker of concentrated aqueous ammonia is p",
        "Providing your answers to the nearest integer",
        "What gas law was used by its formulator to ap",
        "What is the scientific term for the ratio bet",
        "What is the term for the minimum pressure req",
        "What do we call a liquid that has been heated",
        "Identify all of the following three substance",
        "Dry ice is the solid form of what compound?",
        "List the following four components of Earth's",
        "Which of the following do NOT have liquid cry",
        "Place the following four substances in order",
        "If 35 liters of neon gas at 77 degrees Celsiu"
      ],
      'lab': [
        "What is the name for a narrow, cylindrical co",
        "At standard temperature and pressure, how man",
        "Which of the following is a standard laborato",
        "By name or number, identify all of the following four c",
        "While iodine can be used to test for starch,",
        "In a typical thin-layer chromatography experi"
      ],
      'naming': [
        "To one significant figure, what is the mass p",
        "Which of the following is characteristic of a",
        "Distillation depends mostly upon what physica",
        "Phosphorous trioxide is misnamed. If the mola",
        "A large amount of an unknown substance is bro",
        "Identify all of the following four substances",
        "Rank the following four molecules in increasi",
        "Pyrex glass contains many of the same compone",
        "Which of the following BEST describes the fun",
        "Which of the following is closest to the perc",
        "What is the name of the ionic salt with chemi"
      ],
      'nuclear': [
        "In lab, you have a sample of Sciencebowlium t",
        "An isotope has a half-life of 26 years. If a"
      ],
      'organic': [
        "What is the generic name for the trade-named",
        "Identify all of the following three compounds that cons",
        "How many double bonds are present in one mole",
        "Which of the following is the final product o",
        "Which of the following is the formula for n-O",
        "What is the term for a hydrocarbon that only",
        "In organic chemistry, what is the term for a",
        "The dispersity of a polymer would be measured",
        "Which of the following terms best describes t",
        "Name the molecule with the formula CH3COOCH2C",
        "In diagrams of reaction mechanisms, the stand",
        "What is the name of a molecule with a 5-membe",
        "When rubber is vulcanized in order to make it",
        "Organic chemistry is a field of chemistry pri",
        "To a chemist, the term \"organic\" means that a",
        "A pure enantiomeric sample that rotates plane",
        "How many carbon and hydrogen atoms are in a c",
        "Organic compounds that contain double bonds a",
        "Recycling code 2 indicates which of the follo",
        "What is the name of the bond linking each fat",
        "What two chemists, in 2001, were awarded half",
        "Which of the following statements is NOT true",
        "The Monsanto process is the major industrial",
        "What is the systematic IUPAC name for toluene",
        "What is the IUPAC name of the product formed",
        "Butanone can be synthesized via the reaction"
      ],
      'periodic': [
        "Researchers at Oak Ridge National Lab used ch",
        "Which of the following is a product found in",
        "What series of elements, which includes thori",
        "An atom that loses its outer electron or elec",
        "All metals: W) Melt at high temperatures X) C",
        "Which of the following atomic properties most",
        "At room temperature, what is the state of mat",
        "Which of the following is NOT true of metals?",
        "Rank the following three elements in terms of",
        "What is the name for the most malleable and d",
        "What allotrope of sulfur contains irreducible",
        "Which of the following is the term for the minimum",
        "Rank the following three elements in increasi",
        "What is the primary industrial ore of aluminu",
        "Which of the following elements acts as a cat",
        "Which of the following best explains why it i",
        "Identify all of the following three properties tha",
        "In which of the following sets of elements wo",
        "Several candidates have been proposed as the",
        "Identify all of the following three statements concerning be",
        "The +3 oxide of what element is added to molt",
        "Rank the following four elements in terms of"
      ],
      'reactions': [
        "Researchers at the National Energy Technology",
        "Which of the following is never considered ev",
        "What is the reaction of hydrocarbons found in",
        "What mass of sodium hydroxide, in grams, woul",
        "Which of the following describes the phenomen",
        "Which of the following is NOT true for the re",
        "A pure element when mixed with an ionic compo",
        "Which of the following is the BEST example of a ch",
        "Identify all of the following three actions t",
        "The complete combustion of methane results in",
        "Sodium azide and potassium nitrate react to i",
        "When hydrochloric acid in an aqueous solution"
      ],
      'solutions': [
        "Which of the following is the MOST appropriat",
        "Which of the following solid compounds would",
        "Many salts dissolve to a greater extent in ho",
        "Lipstick is known to be a suspension of high",
        "Rank the following three liquids in increasin",
        "How many grams of KCl, with a molar mass of 7",
        "How many grams of sodium chloride is in 2,000",
        "What law gives the solubility of a gaseous sp",
        "To the nearest degree Celsius, what is the bo",
        "Which of the following compounds is INSOLUBLE",
        "You're doing an experiment with soda. You sta",
        "What happens to the freezing point of water a",
        "What is the name given to the process in whic",
        "Which of the following is a type of colloid t",
        "Which of the following solutions, when mixed",
        "What is the name given to a special mixture o",
        "Identify all of the following three sulfate s",
        "Which of the following sulfate salts is the m"
      ],
      'bonding+periodic': [
        "Which of the following most accurately descri"
      ],
      'reactions+solutions': [
        "Under aqueous conditions, which of the follow"
      ]
    },
    EarthSpace: {
      'climate': [
        "Which of the following is NOT a likely impact",
        "Which of the following is least likely to be",
        "Most of the CO2 presently entering Earth's at",
        "The Sahara Desert in Africa is what type of d",
        "Which of the following objects is likely to h",
        "The aurora borealis, or northern lights, woul",
        "Where do the charged particles that strike th",
        "In kelvins, which of the following is closest",
        "Rank the following three carbon reservoirs in",
        "Jet streams are located at what boundary in E",
        "Which of the following is closest to the perc",
        "Most solar radiation is emitted in short wave",
        "Which of the following surfaces has the lowes",
        "The lush forest of the Pacific northwest is c",
        "Anthropogenic means: W) Generated by humans X",
        "Which of the following best explains the dryn",
        "What causes low-pressure weather systems, suc",
        "Which of the following is closest to average",
        "What is the term for one of several bright sp",
        "If illuminated by the same light source, whic",
        "Interactions between the magnetic field and c",
        "What is the term for the days during which th",
        "Winds flowing from high to low pressures on t",
        "If the input of methane in the Martian atmosp"
      ],
      'history': [
        "When geologists are studying a geologic unit",
        "By our current estimations, the Earth is appr",
        "Coal formed from the remains of plants that d",
        "The shells of which of the following zooplank",
        "What is the name of the geologic event record",
        "In South Africa sedimentary rocks of Archean",
        "What is the name of the geologic principle th",
        "What type of unconformity occurs when layers",
        "What is the term for breaks in strata that re",
        "Which of the following radioactive isotopes w",
        "Radiometric dating is a method of obtaining t"
      ],
      'history+rocks': [
        "In which of the following rock types are you"
      ],
      'oceans': [
        "Which of the following properties of water is",
        "Which of the following is NOT true about ocea",
        "What is the limiting factor for phytoplankton",
        "In which of the following biomes does MOST of",
        "About what percentage of the Earth surface is",
        "What molecular substance is primarily respons",
        "Which of the following makes up 97% of the Ea",
        "What is the part of a sea, lake, or river tha",
        "What is the main mechanism of marine transpor",
        "The presence of snow on sea ice has what effe",
        "In the oceans, waves and surf currents are ge",
        "What most commonly happens to the speed of oc",
        "What will be limited by the presence of a thi",
        "Which of the following contains the largest a",
        "Which of the following best describes where t",
        "What two underwater events can cause tsunamis",
        "Even if nothing was done to clean up the 2010",
        "The prevailing wind is blowing towards the so"
      ],
      'rocks': [
        "Which of the following will NOT help crystall",
        "Rank the following three magma types from lea",
        "What type of metamorphism occurs when magma i"
      ],
      'solar': [
        "Which of the following is NOT true of comets?",
        "Which of the following are sometimes called b",
        "Which of the following is NOT true about come",
        "Which of the following is NOT seen by reflect",
        "What radiation belts surround the Earth due t",
        "Identify all of the following three statements that are true of o",
        "Identify all of the following three statements that are true of s",
        "What gas composes the majority of Saturn's at",
        "Which of the following scientists codified th",
        "The term \"dirty snowball\", coined by astronom",
        "Which of the following best explains from whe",
        "The Moon's composition is most similar to whi",
        "What kind of trajectory will a comet follow i"
      ],
      'stars': [
        "At about 10 PM in late summer of 2006, an obs",
        "When large-scale space has zero curvature, it",
        "Our sun produces over 90% of its energy via w",
        "What astronomical measurement is analogous to",
        "Which of the following techniques would you m",
        "The average kinetic energy of ions in the sol",
        "A star has five times the radius of the Sun,",
        "Edwin Purcell won the Nobel Prize in Physics"
      ],
      'surface': [
        "Which of the following is true about the wate",
        "Which of the following is TRUE about the wate",
        "A large mass of ice, formed on land by the co",
        "A flat-topped plateau bordered on all sides b",
        "As you are swimming in a river, you find two",
        "Which of the following is NOT a type of sedim",
        "What term is used to describe an apron of coa",
        "What type of mass wasting event is created wh",
        "What acid, formed from the reaction of carbon",
        "In which of the following climates is chemica",
        "What is the term for the wind-driven transpor",
        "In limestone formations, the development of c",
        "Which of the following structures weakens roc",
        "Aquifers are areas of underground bodies of r",
        "Swelling soils increase in volume when they a",
        "Which 2 of the following 4 choices represent",
        "Which of the following is NOT a major process",
        "What is the largest size of sediment you woul",
        "What is the geologic term for the sinking of",
        "Given the current climatic conditions on Eart",
        "Which of the following geologic conditions is",
        "In a soil profile, the oxidation of primary i",
        "Which of the following is NOT true of tropica",
        "Which of the following materials would make t"
      ],
      'tectonics': [
        "The greatest geophysical impacts from the mov",
        "What is the name of a fracture or zone of fra",
        "What mountain chain composes the majority of",
        "The movement of lithospheric plates over the",
        "Which of the following is LEAST accurate rega",
        "Which of the following is the actual location",
        "Which of the following processes help to form",
        "What is the name for slow and gradual displac"
      ],
      'tools': [
        "NASA's QuickSCAT satellite mapped winds over",
        "What technique is employed by astronomers to",
        "In what year did astronauts first land on the",
        "This powerful telescope weighs about 11 tons,",
        "In a Newtonian telescope, how many degrees is",
        "The image resolution of a large optical teles"
      ],
      'volcanoes': [
        "The best evidence for the model of Earth's in",
        "Which of the following is the hottest region",
        "Crater Lake is not really a crater, but a rem",
        "What is the term, literally meaning 'burning",
        "Which of the following is a layer of the Eart",
        "Scientists were able to determine that the ou",
        "What is the process in Earth's mantle in whic",
        "Identify all of the following three actions t",
        "The inner core of the Earth is most similar i"
      ],
      'weather': [
        "What is the name for the apparent force that",
        "A location that has sea breezes during the da",
        "What is the name for the river of high altitu",
        "Which of the following is the process by whic",
        "What is the term for the lowest temperature t",
        "If air masses move toward mountains from the",
        "When a strong convective cell forms and there",
        "Which of the following best describes surface",
        "Which of the following are the latitudes most",
        "The Palmer Drought Severity Index is based on",
        "Foehn winds, such as the Chinook in the Great",
        "Three hundred-millibar charts are used to vis"
      ],
      'climate+volcanoes': [
        "What happened in 1815 to cause that year to b"
      ],
      'solar+stars': [
        "About how far away is the closest star to the"
      ],
      'tectonics+volcanoes': [
        "Which of the following descriptions is most a",
        "Which of the following is the underlying caus"
      ]
    },
    Energy: {
      'electricity': [
        "Which of the following is NOT a way to reduce",
        "A renewable energy source generates 7 kilowat",
        "How many kilowatt-hours, rounded to the neare",
        "How much power in watts is consumed by a moto",
        "If a 20 watt computer monitor is left on 5,00",
        "In large coal and nuclear power plants, the p",
        "At what point in time is a CFL's energy consu",
        "In the U.S., the frequency of alternating cur",
        "Lighting products often come with a rating th"
      ],
      'environment': [
        "Research at Lawrence Livermore National Labor",
        "Which of the following choices describes one",
        "What is the term for the liquid, consisting o",
        "According to the U.S. Fish and Wildlife Servi",
        "When a strip mine is closed, the mining compa",
        "To the nearest ten percent, what percent of t",
        "Which of the following materials yields the g",
        "Natural gas systems are the greatest source o"
      ],
      'environment+solar': [
        "Which of the following is not a potential env"
      ],
      'environment+storage': [
        "Why are alkaline batteries NOT always recycla"
      ],
      'fossil': [
        "Which of the following did NOT come from a on",
        "Which of the following fuels is used in peake",
        "Which of the following are the two primary pr",
        "What region of the country has the greatest p",
        "Which of the following is NOT a possible reas",
        "Which of the following percentages is closest",
        "The National Energy Technology Lab is leading"
      ],
      'nuclear': [
        "What two states together account for approxim",
        "Princeton Plasma Physics Lab researchers are explo",
        "Which of the following is closest to the percent o",
        "Which of the following countries generates th",
        "Which of the following countries produces the",
        "Which of the following particles has the leas",
        "Which of the following countries has the highest percentage of its electricity produced by",
        "Which U.S. government body regulates nuclear"
      ],
      'nuclear+renewable': [
        "The ultimate energy source for geothermal ene"
      ],
      'nuclear+research': [
        "The first useful nuclear-generated electricit"
      ],
      'physics': [
        "SunStop is a flexible film developed at the N",
        "Food provides energy in what form? W) Chemica",
        "Taking the speed of light to be 300,000,000 m",
        "Rank the following three materials from best",
        "What is the term for the total energy used to",
        "Which of the following types of energy is ass",
        "According to the U.S. Energy Information Admi"
      ],
      'physics+renewable': [
        "What kind of potential energy is stored in th"
      ],
      'renewable': [
        "Which of the following statements best descri",
        "Which of the following areas of the United St",
        "Which of the following gases is being capture",
        "Which of the following is closest to the percentag",
        "What state has the largest geothermal power g",
        "Which of the following is considered a zero m",
        "Tidal energy is difficult to practically harn",
        "Biodiesel contains less sulfur than petroleum",
        "Since 2007 all cars and trucks in the US have",
        "Which of the following regions of the United",
        "Which of the following is a benefit of using",
        "A DOE geothermal research project has establi",
        "What is the primary gaseous element of wood g",
        "According to predictions by the Department of",
        "Which of the following countries has the high",
        "What was the primary energy source for most o",
        "Relative to conventional sources, such as liq",
        "Which of the following would be the most appr",
        "What are the percentages of ethanol used in t",
        "Most gasoline in the United States is E10, me",
        "Which of the following is NOT an advantage of",
        "Which of the following energy generation meth",
        "The power produced by a wind turbine depends",
        "What percentage of the world's geothermally p",
        "Landfill gas, a potential source of energy, i",
        "If a power station is referred to as an under"
      ],
      'solar': [
        "Which of the following is a primary issue ass",
        "What is the Earth's most abundant energy sour",
        "Concentrated solar power stores the sun's rad",
        "Which of the following has long been consider",
        "To absorb the most heat from the Sun, a colle",
        "Most photosynthetically active radiation occu",
        "In a photovoltaic cell, what is generally the"
      ],
      'storage': [
        "Which of the following devices stores electri",
        "What one-carbon alcohol can be used directly",
        "What valuable co-product of the water-gas-shi",
        "Electric vehicles are propelled by electric m"
      ],
      'environment+renewable': [
        "In comparison to diesel, biodiesel contains v"
      ],
      'research+storage': [
        "Scientists at the National Renewable Energy Lab ar"
      ]
    },
    Math: {
      'algebra': [
        "Give one of the linear factors of 6x2 – 31x +",
        "The equation (2 + x) + y = 2 + (x + y) best i",
        "Solve the following equation: (3/4)x = -12",
        "A bacteria population is estimated to be mode",
        "Bethany and Charlene are 7 years apart in age",
        "Evaluate y = 5x^2 + 4x^3 + 12 when x = -2",
        "Nick's car costs $450 per month for car payme",
        "Evaluate 12y/5x when y = 2 and x = 0",
        "A cell phone plan costs a fixed rate per mont",
        "What is the sum of the two expressions 2a + 9",
        "What is the square of the binomial x – 8?",
        "What type of growth does y = 36 times 7^x rep",
        "If the county fair charges a $4 entrance fee",
        "Dividing a certain number by 2 yields the sam",
        "The sum of two numbers is 16 and their produc",
        "If Chris weighs 15 pounds more than Stephanie",
        "Express the product of the two binomials 3x +",
        "Simplify: the quantity of 2a plus 2b plus 2c",
        "Fred is twice as old as Marco and Marco is 4",
        "Divide 16 into two parts, such that twice the",
        "Three apples and two bananas cost 190 cents.",
        "What is the coefficient of x^2 in the expansi",
        "What is the product of the two binomials 2x +",
        "Solve the following equation for x over the n",
        "Giving your answer in standard form, what is",
        "The values of a, b, c, and d are 0, 1, 2, and",
        "The sums of three whole numbers taken in pair",
        "Lloyd is asked by his teacher to subtract 4 f",
        "If (x-y)/(x+y) = 9/13, what is the value of x",
        "Find the following product, giving your answe",
        "Evaluate the following expression: log base 3",
        "If log base 10 of 100^(2x) = 2, what is the v",
        "Solve the following equation for x: log base",
        "What is 8 to the power of log base 2 of 5?",
        "At his latest basketball game, LeBron attempt",
        "What is the value of the infinite expression",
        "How many roots satisfy the equation √(6-x) =",
        "Which of the following represents a simplific",
        "A man buys candies for x cents per dozen and",
        "What is the what if f(x) = 4x^3 - 4x^2 + 10,",
        "If (a + b)/b = 3.5, what is a/b?",
        "What two numbers have a sum of 36 and a produ",
        "The equation open parenthesis x + 2 close par",
        "If the product of two binomials is h^2 + 2h -",
        "What is the value of x when x/3 + 5 = 18?",
        "If f of x equals -2 times 8 to the x power, w",
        "What is the coefficient of the ac term in the",
        "For the function f of x = x^2 - 10, evaluate",
        "What is the polynomial in the variable x with",
        "Solve the following equation for x over the i",
        "Solve the following equation for x over the r",
        "Convert log base 4 of 53 into a base 10 expre",
        "Express the following radical in its simplest",
        "Solve the following inequality for x, giving",
        "Todd the Tortoise is 268 years old, while Sam",
        "Let g(x) = (x - 1)^2. What is the set of all",
        "Given f(x) = √(2 - x), for what value or valu",
        "What is the x-coordinate of the solution of t",
        "What is the antilog base 9 of 2?",
        "What is the remainder when 2x^4 + 3x^3 - 7x -"
      ],
      'algebra+coordinate': [
        "Given the graph of a quadratic polynomial fun",
        "For a system of two linear equations, which o"
      ],
      'arithmetic': [
        "What kind of fraction has the absolute value",
        "To the nearest whole number, what is 51.27 pl",
        "An item is originally priced at 20 dollars. I",
        "Express the following in scientific notation",
        "Rounded to the nearest whole number, what is",
        "Arrange the following 4 choices from the one",
        "Rounded to the nearest whole number, how many",
        "Which of the following is a number with 3 sig",
        "What temperature in degrees Celsius is equiva",
        "What is the year of a person's death who was",
        "What is the identity element for addition on",
        "What is the cube root of 8?",
        "What is the square root of 169?",
        "Four divided by zero is: W) 4 X) Undefined Y)",
        "If a does not equal 0, what is the multiplica",
        "If on average 6 people drink two-thirds of a",
        "Simplify 8 × 23 + 8 × 7 + 8 × 5. Express the",
        "A jet travels 2500 miles in 6 hours. To the n",
        "On a 100-mile road trip, you drive the first",
        "Mary left home at 8:00 a.m. and drove until 2",
        "If it takes you 50 minutes to walk uphill 2 m",
        "Arrange the following 4 fractions from the LA",
        "Simplify: 0.99 - 0.0099.",
        "What is the cube root of 343?",
        "Which of the following is the least volume? W",
        "It takes 11,600 pecans stacked end-to-end to",
        "You earn two extra credit points on a test th",
        "To the nearest whole number, what is 35.26 pl",
        "Malcolm drove his car a distance of 2 miles i"
      ],
      'calculus': [
        "A particle moves along the x-axis. Its positi",
        "What is the slope of the tangent line to the",
        "Determine the coordinates of each inflection",
        "What is the slope-intercept equation of the l",
        "A differentiable function f of x has domain t",
        "Let f(x) = x^2 + e^x and g(x) = 1/x^2. Determ",
        "Expressing your answer to the nearest hundred",
        "If f of x equals 3x^2 - x + 2, what is f prim",
        "Providing your answer as an improper fraction",
        "Providing your answer in simplest form, give",
        "If the line tangent to the graph of the funct",
        "Which of the following is true regarding the",
        "If the line tangent to the graph of the diffe"
      ],
      'calculus+trig': [
        "In which of the following intervals is the gr",
        "If f of x equals the natural log of cosine x,",
        "Evaluate the integral from 0 to π/3 of sine 3",
        "Evaluate the integral from -π/4 to π/4 of tan",
        "What is the amplitude of the graph of y = the"
      ],
      'coordinate': [
        "What is the standard form of the equation of",
        "Giving your answer in standard form, what is the e"
      ],
      'coordinate+geometry': [
        "What is the radius of the circle with equatio",
        "Find the coordinates of the center and the ra",
        "What is the area of the triangle formed by th"
      ],
      'geometry': [
        "What is the mathematical term for coplanar li",
        "A squirrel runs 11 meters north, 7 meters wes",
        "What is the side of a square, in centimeters",
        "Identify all of the following 4 sets of numbe",
        "Four points are all equidistant from a fifth",
        "Using the point names A, B, C, D, E, F, G, an",
        "If you walk north for 3 miles along 1st stree",
        "Which of the following best describes two ang",
        "If 2 coplanar parallel lines are intersected",
        "A flagpole casts a 100-foot long shadow. If a"
      ],
      'geometry+trig': [
        "A 12-foot ladder leans against a vertical wal"
      ],
      'numbers': [
        "How many zeroes are at the end of 25 factoria",
        "Identify all of the following four operations",
        "Which of the following is a rational number?",
        "How many positive integral factors exist for"
      ],
      'probability': [
        "Give the numerical value for the number of di",
        "A restaurant offers a combo consisting of the",
        "A bag contains 20 socks that are identical ex",
        "A bag contains 24 socks: 6 are red, 8 are whi",
        "What is the probability that an integer chose",
        "In how many different orders can you play 5 s",
        "In the mid-state football conference, each te",
        "A basketball player makes 6 baskets during a",
        "A set of 14 points has 3 that are collinear a",
        "How many four-digit numbers have exactly the"
      ],
      'sequences': [
        "Identify all of the following 4 terms that ap",
        "What is the fifth number in the geometric seq",
        "If a1 = 3 and an = 5 + 2an-1 for all integers",
        "If oranges are piled in a pyramid with 1 oran"
      ],
      'statistics': [
        "The mean number of weekly work hours for 16 p",
        "What is the arithmetic mean of the numbers: -",
        "A student club sells tickets to a school play",
        "The mean of a set of 5 numbers is 6. Four of",
        "Consider a criminal trial in which the defend",
        "What is the average of the first 10 prime num",
        "Consider two sets, A and B, that show a corre",
        "What is the median of the set of the first 20",
        "On a calculus pop quiz, 15% of the students s"
      ],
      'trig': [
        "In degrees, what is the smallest angle x > 0",
        "Given the right triangle with legs of length",
        "The terminal side of an angle in standard pos"
      ],
      'algebra+numbers': [
        "What are two consecutive positive odd integer"
      ],
      'algebra+geometry': [
        "Given a parallelogram WXYZ, such that angle Z"
      ],
      'numbers+probability': [
        "How many positive integers less than 1,000 ca"
      ],
      'calculus+sequences': [
        "Providing your answer in decimal form, what i"
      ],
      'advanced': [
        "The complex number -4 lies on the boundary be"
      ]
    }
  };

  // The same for study cards, by the card's exact term.
  var CARD_FIXES = {
    Biology: {
      'biochem': ["Hydrophobic", "Noncompetitive Inhibition", "Biosynthesis"],
      'cells': ["Pinocytosis", "Cell", "Multicellular", "Binary Fission", "Stem Cells", "Stem Cell", "Sodium-Potassium Pump", "Microscope", "Tissue"],
      'genetics': ["Centromere", "Polyploidy", "Gametogenesis", "Zygote", "Pleiotropy", "Helicase", "Restriction Enzyme", "Oogenesis", "Spermatogenesis"],
      'genetics+evolution': ["Population Genetics"],
      'animals': ["Species", "Scientific Name", "Bipedal", "Blastula"],
      'plants': ["Plant Hormones", "Plant Kingdom", "Mycorrhiza"],
      'ecology': ["Decomposition & Nutrient Cycling", "Energy Pyramid", "Endangered", "Scavenger"],
      'evolution': ["Adaptive Radiation", "Selective Breeding"],
      'microbes': ["Halophile", "Thermophile", "Phytoplankton"],
      'human': ["Anatomy", "Physiology", "Carcinogen"]
    },
    Chemistry: {
      'reactions': ["Environmental Chemistry", "Dehydration", "Flammable", "Hydrolysis", "Photolysis", "Photochemistry", "Phosphorescent", "Oxygenate", "Molar Mass", "Percent Composition"],
      'solutions': ["Hygroscopic", "Deliquescent", "Desiccant", "Insoluble", "Efflorescence", "Crystallization", "Van 't Hoff Factor", "Surfactant", "Dissociation", "Hydrophobic", "Osmotic Pressure", "Micelle"],
      'naming': ["Anhydrous", "Diatomic", "Monatomic", "Oxide", "Sodium Chloride"],
      'atoms': ["Ion", "Effective Nuclear Charge", "Atomic"],
      'acids': ["Monoprotic", "Amphiprotic", "Lewis Acid", "Autoionization", "Caustic", "Corrosive", "Alkaline"],
      'organic': ["Dimer", "Biochemistry", "Thermoplastic", "Hydrogenation", "Halogenation", "Aromatic Compound"],
      'gases': ["Matter", "Kinetic Theory", "Volatile", "Dalton's Law", "Van der Waals Equation", "Avogadro's Law", "Heat of Fusion", "Heat of Vaporization", "Ozone"],
      'periodic': ["Hydrogen", "Ductile", "Conductivity", "Inert", "Noble Gases", "Carbon", "Nitrogen"],
      'bonding': ["Hydrophilic", "Graphite", "Diamond", "Molecular", "Triatomic"],
      'energy': ["Heterogeneous Catalyst", "Thermochemical", "Thermochemistry"],
      'lab': ["Distillation", "Nanoparticle"]
    },
    Physics: {
      'fluids': ["Aerodynamics", "Aerodynamic", "Pneumatic", "Hydrodynamic", "Surface Tension"],
      'waves': ["Superposition", "Attenuation", "Redshift", "Blueshift", "Energy in Waves", "Simple Harmonic Motion", "Medium", "Microphone", "Radar", "Subsonic", "Wave Speed", "Speed of Sound"],
      'light': ["Interferometer", "Fluorescence", "Light Wave", "Speed of Light", "Isotropic", "Anisotropic", "Spectrometer"],
      'forces': ["Dynamics", "Static", "Statics", "Rolling Friction", "Air Resistance", "Center of Mass", "Young's Modulus"],
      'motion+forces': ["Air Resistance & Terminal Velocity"],
      'rotation': ["Microgravity", "Centripetal Acceleration", "Angular Momentum Conservation", "Angular Momentum", "Rotational Motion", "Circular Motion (Basic)", "Escape Velocity", "Gravitational Force", "Parallel Axis Theorem", "Moment of Inertia", "Centripetal Force", "Centrifugal Force", "Rotational Kinetic Energy", "Angular Velocity", "Angular Acceleration", "Tangential Velocity", "Weightlessness"],
      'electricity': ["Electromotive Force", "Electric Power & Energy", "Drift Velocity"],
      'modern': ["Nuclear Energy (Basic)", "Photoelectric Threshold", "Wave-Particle Duality", "Mass-Energy Equivalence", "Strong Nuclear Force", "De Broglie Wavelength"],
      'magnetism': ["Magnetic Force", "Electromagnet", "Electromagnetism", "Faraday's Law", "Eddy Current", "Ampère's Law", "Lorentz Force"],
      'heat': ["Transfer of Thermal Energy", "Wien's Displacement Law"],
      'energy': ["Gravitational PE", "Elastic Collision"],
      'motion': ["Reference Point", "Galileo Galilei", "Decelerate", "Acceleration Due to Gravity"],
      'units': ["Kilogram", "Centimeter", "Millisecond", "Nanometer", "Kilometer", "Altimeter", "Dynamometer"]
    },
    EarthSpace: {
      'climate': ["Deforestation & Habitat Loss", "Biosphere", "Paleoclimatology", "Magnetosphere"],
      'surface': ["Peninsula", "Isthmus", "Glaciers & Ice Ages", "Geomorphology", "Regolith"],
      'volcanoes': ["Convection Currents", "Core", "Island Arc", "Laccolith", "Oceanic Crust"],
      'solar': ["Precession", "Rotation", "Revolution", "Solar Wind", "Nebular Hypothesis", "Geocentric", "Terrestrial", "Oort Cloud"],
      'tectonics': ["Panthalassa", "Ocean Trench", "Seismograph", "Liquefaction", "Supercontinent", "Paleomagnetism", "Moment Magnitude Scale"],
      'oceans': ["Current", "Percolation", "Evapotranspiration", "Watershed"],
      'tools': ["Hemisphere", "Altitude"],
      'stars': ["Astronomy", "Extraterrestrial"],
      'weather': ["Jet Stream", "Meteorology"],
      'rocks': ["Bioclastic"],
      'history': ["Dendrochronology", "Geochronology"]
    },
    Energy: {
      'physics': ["Energy in Living Systems", "Radiant Energy", "Elastic PE", "Light Energy", "Sound Energy", "Weatherization", "Retrofit", "Energy Audit", "Energy Conservation", "Insulation", "Photosynthesis as Energy Storage", "Brayton Cycle", "Superheated Steam", "Condenser", "Electromagnetic Energy", "Cooling Tower", "Energetic", "Ventilation", "Double Glazing", "Electron Volt", "Supercritical Fluid", "Energy Return on Investment"],
      'fossil': ["Nonrenewable Energy", "Nonrenewable", "Hydrodesulfurization", "Volatile Matter", "Combustible", "Ignition", "Fischer-Tropsch Process"],
      'electricity': ["Net Metering", "Energy Poverty", "Microgrid", "Electrification", "Levelized Cost", "Levelized Cost of Energy (LCOE)", "Ohmic Heating", "Wattmeter", "Blackout", "Steam Turbine", "Capacity Factor"],
      'renewable': ["Intermittency", "Hydrokinetic", "Methanogen", "Thermocline", "Biogas", "Anaerobic Digestion", "Ocean Thermal Energy Conversion", "Hydroelectric Power (Basic)", "Hydroelectric Power", "Tidal Power", "Anaerobic", "Transesterification", "Bioenergy", "Ocean Wave Power"],
      'storage': ["Electrolyzer", "Rechargeable"],
      'solar': ["Insolation", "Monocrystalline", "Polycrystalline", "Photocurrent"],
      'environment': ["Deforestation", "Reforestation", "Biodegradable", "Particulate", "Thermal Pollution", "Effluent", "Electrostatic Precipitator"],
      'nuclear': ["Plasma", "Nuclear Power (Basic)", "Nuclear Power", "Binding Energy", "Mass Defect", "Bremsstrahlung", "Fertile Material", "Critical Mass"]
    },
    Math: {
      'probability': ["Game Theory", "Graph Theory", "Bayes' Theorem", "Stochastic", "Sample Space", "Pascal's Triangle", "Fundamental Counting Principle"],
      'statistics': ["Range", "Measures of Center & Spread", "Bimodal", "Interpolation"],
      'algebra': ["Algebra Basics", "Binomial", "Distributive Property", "Composite Function", "Rational Functions", "Rational Function", "Vieta's Formulas", "Remainder Theorem", "Rational Root Theorem", "Injective", "Surjective", "Commutative", "Associative", "Commutative Property", "Associative Property", "Power of a Power", "Product of Powers", "Constant", "Direct Variation", "Algebra", "Cube Root"],
      'algebra+probability': ["Binomial Theorem"],
      'numbers': ["Place Value & Number Systems", "Mathematical Induction", "Real Number"],
      'arithmetic': ["Millennium", "Bicentennial", "Estimation"],
      'geometry': ["Isometry", "Similar", "Corollary", "Axiom", "Transversal", "Scale Drawings & Measurement", "Torus", "Paraboloid", "Lemma", "Contrapositive", "Adjacent", "Theorem", "Scale Factor"],
      'advanced': ["Isomorphic", "Euler's Formula & Complex Analysis", "Homomorphism", "Euler's Formula", "Permutation Matrix"],
      'calculus': ["Quotient Rule", "Numerical Methods", "Mean Value Theorem", "Infinitesimal"],
      'sequences': ["Geometric Sequence", "Sum of an Infinite Geometric Series"],
      'trig': ["Pythagorean Identity", "Double Angle Formula"],
      'coordinate': ["Distance Formula"]
    }
  };

  var OTHER = { id: 'other', name: 'Other' };
  // The study pages say "Earth Science"; the question bank says "EarthSpace".
  var ALIAS = { 'Earth Science': 'EarthSpace' };
  function key(subject) { return ALIAS[subject] || subject; }

  function list(subject) {
    return (TOPICS[key(subject)] || []).map(function (t) { return { id: t[0], name: t[1] }; }).concat([OTHER]);
  }

  // Topics marked "true" at the end of their row are general ones (a calculus
  // question is full of algebra words), so they only count when no specific
  // topic matches.
  function best(subject, text) {
    var all = TOPICS[key(subject)] || [];
    var ids = pick(all.filter(function (t) { return !t[3]; }), text);
    return ids.length ? ids : pick(all.filter(function (t) { return t[3]; }), text);
  }

  function pick(topics, text) {
    var top = 0, ids = [];
    topics.forEach(function (t) {
      // Count different words, so repeating one word doesn't outvote the rest.
      var seen = {}, n = 0;
      (text.match(t[2]) || []).forEach(function (w) {
        w = w.toLowerCase();
        if (!seen[w]) { seen[w] = 1; n++; }
      });
      if (n > top) { top = n; ids = [t[0]]; }
      else if (n && n === top) ids.push(t[0]);
    });
    return ids;
  }

  // Try the main text first; a tie counts as both topics. Only look at the
  // extra text if the main text says nothing, and only trust a clear winner.
  var cache = {};
  function classify(subject, main, extra) {
    var k = key(subject) + '|' + main;
    if (cache[k]) return cache[k];
    var ids = best(subject, main);
    if (!ids.length && extra) {
      ids = best(subject, extra);
      if (ids.length > 1) ids = [];
    }
    return (cache[k] = ids.length ? ids : [OTHER.id]);
  }

  // Wrong multiple-choice options are left out of the main text: "W) Heart"
  // shouldn't make it a heart question unless Heart is the answer.
  function ofQuestion(subject, q, a) {
    var k = key(subject) + '|?' + q;
    return cache[k] || (cache[k] = fixed(subject, q) || sorted(subject, q, a));
  }

  function fixed(subject, q) {
    var f = FIXES[key(subject)] || {};
    var hit = null, longest = 0;
    for (var ids in f) {
      f[ids].forEach(function (start) {
        // The longest match wins, so a more exact entry beats a shorter one.
        if (start.length > longest && q.indexOf(start) === 0) { hit = ids; longest = start.length; }
      });
    }
    return hit && hit.split('+');
  }

  function sorted(subject, q, a) {
    var cut = q.search(/\sW\)/);
    return classify(subject, (cut < 0 ? q : q.slice(0, cut)) + ' ' + a, q);
  }

  function ofCard(subject, term, def) {
    var f = CARD_FIXES[key(subject)] || {};
    for (var ids in f) if (f[ids].indexOf(term) !== -1) return ids.split('+');
    return classify(subject, term, def);
  }

  // "Genetics & DNA, Plants" from { Biology: ['genetics', 'plants'] }. Only
  // known topics are named, so it's safe on settings sent by another player.
  function describe(sel) {
    var names = [];
    Object.keys(sel || {}).forEach(function (s) {
      var ids = Array.isArray(sel[s]) ? sel[s] : [];
      list(s).forEach(function (t) { if (ids.indexOf(t.id) !== -1) names.push(t.name); });
    });
    return names.join(', ');
  }

  // Topic ids for each question in a bank, as the picker's items() wants them.
  function bankItems(subject, bank, keep) {
    return Object.keys(bank || {}).filter(function (q) { return !keep || keep(q); })
      .map(function (q) { return ofQuestion(subject, q, bank[q]); });
  }

  var LABELS = { EarthSpace: 'EARTH & SPACE', Math: 'MATHEMATICS' };

  // ── The picker ────────────────────────────────────────────────────────────
  // opts.mount      element to draw in
  // opts.subjects() subjects currently chosen
  // opts.items(s)   array with the topic ids of each question/card in subject s
  // opts.onChange() called when the user changes the topics
  // opts.need()     optional: how many questions are wanted, for a "too few" note
  // opts.short      optional: what that note says
  // opts.empty      optional: text shown when no subject is chosen
  // opts.load(s)    optional: for big question banks, returns a promise that the
  //                 questions have arrived; opts.ready(s) says if they have.
  //                 A subject is then only loaded and sorted when its topics
  //                 are showing or one has been chosen.
  // Nothing selected in a subject means all of its topics.
  function picker(opts) {
    var chosen = {};   // subject -> { topicId: true }
    var opened = {};   // subject -> is its row unfolded
    var items = {};    // subject -> items(), refreshed by refresh()
    var rows = {};
    var root = opts.mount;
    var note = document.createElement('div');
    root.classList.add('tp');
    // Practice starts the quiz on Enter; don't let it do that from a topic.
    root.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.stopPropagation(); });

    function ids(s) { return Object.keys(chosen[s] || {}); }

    // A subject whose row isn't on screen is never filtered.
    function has(s, topicIds) {
      return !rows[s] || !ids(s).length || topicIds.some(function (id) { return chosen[s][id]; });
    }
    function allows(s, q, a) { return !rows[s] || !ids(s).length || has(s, ofQuestion(s, q, a)); }

    // With big banks, only a subject narrowed to chosen topics can run short.
    function mightRunShort() {
      return !opts.load || opts.subjects().every(function (s) { return ids(s).length && items[s]; });
    }

    function matching() {
      return opts.subjects().reduce(function (n, s) {
        return n + (items[s] || []).filter(function (t) { return has(s, t); }).length;
      }, 0);
    }

    function get() {
      var out = {};
      opts.subjects().forEach(function (s) { if (ids(s).length) out[s] = ids(s); });
      return out;
    }

    function set(sel) {
      chosen = {};
      Object.keys(sel || {}).forEach(function (s) {
        if (!Array.isArray(sel[s])) return;
        chosen[s] = {};
        list(s).forEach(function (t) { if (sel[s].indexOf(t.id) !== -1) chosen[s][t.id] = true; });
        if (ids(s).length) opened[s] = true;
      });
      refresh();
    }

    // Repaint highlights and the note without rebuilding, so focus isn't lost.
    function paint() {
      Object.keys(rows).forEach(function (s) {
        var sel = ids(s);
        rows[s].now.textContent = sel.length ? list(s).filter(function (t) { return chosen[s][t.id]; })
          .map(function (t) { return t.name; }).join(', ') : 'All topics';
        rows[s].all.setAttribute('aria-pressed', sel.length ? 'false' : 'true');
        rows[s].btns.forEach(function (b) {
          b.setAttribute('aria-pressed', chosen[s] && chosen[s][b.dataset.topic] ? 'true' : 'false');
        });
      });
      var need = opts.need ? opts.need() : 0;
      note.textContent = need && mightRunShort() && matching() < need ? (opts.short || 'Not many questions on this, so it will be shorter than you picked.') : '';
    }

    function button(text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-btn';
      b.textContent = text;
      return b;
    }

    // Redraw after the level, subjects or question type change. A chosen topic
    // with nothing in it any more is dropped, so it can't filter unseen.
    function refresh() {
      var subjects = opts.subjects();
      root.innerHTML = '';
      rows = {};
      items = {};
      if (!subjects.length) {
        var p = document.createElement('p');
        p.className = 'tp-empty';
        p.textContent = opts.empty || 'Pick a subject first.';
        root.appendChild(p);
        return;
      }
      subjects.forEach(function (s) {
        var row = document.createElement('details');
        row.className = 'tp-row';
        row.open = subjects.length === 1 || !!opened[s];
        var head = document.createElement('summary');
        var name = document.createElement('span');
        name.className = 'tp-name';
        name.textContent = LABELS[s] || s.toUpperCase();
        var now = document.createElement('span');
        now.className = 'tp-now';
        head.appendChild(name);
        head.appendChild(now);
        head.addEventListener('click', function () { opened[s] = !row.open; });
        row.appendChild(head);

        var box = document.createElement('div');
        box.className = 'tp-btns';
        var all = button('ALL');
        all.addEventListener('click', function () { chosen[s] = {}; paint(); changed(); });
        box.appendChild(all);
        row.appendChild(box);
        root.appendChild(row);
        rows[s] = { now: now, all: all, btns: [], row: row, box: box };
        row.addEventListener('toggle', function () { if (row.open) fill(s); });
        if (!opts.load || row.open || ids(s).length) fill(s);
      });
      note.className = 'tp-note';
      note.setAttribute('role', 'status');
      root.appendChild(note);
      paint();
    }

    // Sort a subject's questions into topics and add its buttons.
    function fill(s) {
      var r = rows[s];
      if (!r || r.filled) return;
      if (opts.load && !opts.ready(s)) {
        if (r.waiting) return;
        r.waiting = document.createElement('span');
        r.waiting.className = 'tp-empty';
        r.waiting.textContent = 'Loading topics…';
        r.box.appendChild(r.waiting);
        opts.load(s).then(function () {
          if (rows[s] !== r) return;          // redrawn while we waited
          r.waiting.remove();
          r.waiting = null;
          fill(s);
          paint();
        }, function () {
          if (rows[s] !== r) return;
          r.waiting.textContent = "Couldn't load the topics. Check your internet connection.";
        });
        return;
      }
      r.filled = true;
      items[s] = opts.items(s);
      var used = {};
      items[s].forEach(function (t) { t.forEach(function (id) { used[id] = true; }); });
      ids(s).forEach(function (id) { if (!used[id]) delete chosen[s][id]; });
      list(s).forEach(function (t) {
        if (!used[t.id]) return;
        var b = button(t.name);
        b.dataset.topic = t.id;
        b.setAttribute('aria-pressed', chosen[s] && chosen[s][t.id] ? 'true' : 'false');
        b.addEventListener('click', function () {
          chosen[s] = chosen[s] || {};
          if (chosen[s][t.id]) delete chosen[s][t.id]; else chosen[s][t.id] = true;
          paint();
          changed();
        });
        r.btns.push(b);
        r.box.appendChild(b);
      });
    }

    function changed() { if (opts.onChange) opts.onChange(); }

    refresh();
    return { refresh: refresh, paint: paint, has: has, allows: allows, matching: matching, get: get, set: set };
  }

  window.SBTopics = { list: list, key: key, ofQuestion: ofQuestion, ofCard: ofCard, describe: describe, bankItems: bankItems, picker: picker };
})();
