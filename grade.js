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
  const CONFUSABLES = new Set('abcission abduction abiotic able abrasion absolutely absorption absorptive abundance accelerate accelerated accelerates accelerating acceleration accelerator acceptor accreting achaean achiral achondrites achromatic acidify acidity acidus across actin actindies acting actinides actinium action actions activate activating activation activator active actively actus acylation adaption adaptive addiction addictive adding addison addition additional additive adduction adductor adenine adhere adherent adhesion adhesive adjective admission adoption adsorption advance advances aedes aeration aerobic aether affect afferent affinity africa african aids aion alane alaskan alberta albumin alder aldose alert alga algae algal algol alien alignment alignments alike alimentary alive alkane alkanes alkene alkenes alkyne allergen allergic alley allo allometric allopatric allosteric allotropes allow allowing allows alluvial alter alternate alternating alternation alternative altimeter altitude altitudes aluminous amazonite ameba america american americas ames amictic amide amine amino ammonite amnion amniotes amniotic amount amphibole amphidromic amphiprotic amphoteric amphoterism amphoteros ample amplified amylose anabolic anabolism anaboloid anaerobe anaerobes anaerobic anagenesis analogue analysts analytic analyzes anaphase ancestry andes andesite andesites andesitic andreas androgens anemic anergy aneuploid angled angler angular anhydride anhydrite aniline animal animals anion anions ankle annular anode anodes another antarctic antarctica antelope anterior anthracis anthropo antibodies anticlinic antimony antinode antinodes antipode anton aphelion apoenzyme aposematic applies apply approximating aprotic arabian arabic arachnid arachnids arachnoid arbuscular arch archaea archaeal archaean archean argonite argonne aridity arises aromatic around arrow arterial arteries arterioles artesian arthropod arthropods article artificially asbestosis ascending ascomycete aseismic asexual aside asparagus aspartame associate associating association aster asteroid asteroids asters astrocytes asymmetric asymmetry atactic athenosphere athletic ation atmosphere atmospheres atmospheric atomospheric atopic attached attacked attention attract attracts audition auroral australia australian australis austria autumn avarage averaged aves avocados axes axillary axioms axion axions axis axons azeotrope azeotropes azide azimuth back backarc backing backyard bacteria bacterial bacterially bacteriophiles bacterium bakes baking balanced baltic bands barbed barrel barren barrow bars baryonic basal basalt basaltes basalts based baseline basement bases basic basidiomycete basification basis basking basophile basophilic bass bateman batesian bathymetric batter batteries bayer bayes beach beaches beading beads beaker beaks beaming beams beans beard bearer bearing bears beating beats bedding beers beets behavior behaviors being bells belts bending bends benefits benzoic bergshrund berkelium berkley bernouilli bests bicarbonate bijection bijective bilaterally billion bimolecular binational bind binding binds biogenesis bioluminescence biosphere biotic biotin biphosphate bipyramid bipyramidal birch bisection bison bisphosphate bisulfite biting black blacking bladed blame blanched blend blink block blood bloom blower blowers blowing blown blueschist bodied boiling boils bolometer bolometric bolts bond bonding bonds bones boney boom boots border boreal bores born boron boson boston botane boulder bounces bound bowling boxes braces brahe brain brake braking branched brand breach breaking breeding breezes brian bridge bridging bright brightest bring bringing brings broad broke bromide bromine bronchus brood brownish bryophyta bryophyte bryophytes bubble bubbled bubbles buckeyballs budding bumble bunches bundled buret burner burnt bursa burst buses butan butanal butane butanol butene butyl byproducts cable cadherins calcaneus calculation caldaria calling calls callus calms calor caloric calorie calories calorimetry caloris calvin calving cambial camelina cameras canary cancel canker canning cannon cannot cans capacitor capacity capillus capric capricornus caprolites captive carbenes carbo carbon carbonate carbonated carbonates carbonic carbons carbonyl carboxyl carboxylase carboxylate carboxylated carboxylation carboxylic carcino cards cargo carl carnivora carnivore carnivores carnivorous carnot carolina carrier carrots cartesian carve carved cases catabolic catabolism cataclysm catadromous catalase catalyse catalyses catalysis catalyze catalyzes catastrophic category catena catfish cathode catio cation caves celcius cello cellulase cellulases cellulosic cementation cements cenozoic centaur centauri centaurs centaurus center centers centi centigrade centri centrifugal centrifuge centrifuged centrifuges centriole centrioles centromere centrosome century cephalopod cephalopods ceramic ceramics cerebral ceres cerium cervical cesium chain chair chairs chalcogens chamber chambers chance change changed chara charge charged charger chargers charges charging charlene charles charophyte chart charting chase chasm cheating checking cheir chelicerates chemically chemicals chemiosmotic chemolithotroph chemoreceptor chemosynthetic chest chicon chilling chin chitin chiton chloramine chlorate chloric chloride chlorides chlorine chlorite chloro chloroflurocarbons chlorophyta chloros chlorosis chlorous chomosphere chondrichthyan chondrichthyans chondricthyes chondrites chondrules choosing chordae chordate chordates choric chose christmas chromate chromates chromatic chromatid chromatids chromatin chromatographic chromite chromophore chromophores chromosomal chronic churning cider cilary ciliated ciliates cinder cinis circularly circulate circulating citrate citric citrus clade claims clams clarity class clast clastic clasts claus clavate clavius claws clays cleaning clearing cleave cleaves climatic clinging clinical cloacal clock clone close closed closer closes closet closing cloudy clover clustering cnidarian cnidarians coals codes codified codominance codominant codon coelem coeloms coevolution coexistence cogeneration cohesion cohesive coiling coils coined coins colder collapsed collection collective college collide collided collides collies collinear collisional colon colony color colored coloring combine combines combing combustus come comes coming commensalists commodity community compensate compensation competent competition competitive competitor complete compose composition compost compressing compression compressional compressions compressive compressor computation concave concentrate concentrates concentrating concentrator concert concerted concluded concoction condense condition conditional conditioned conditioner conditions condon condor conductance conducting conduction conductive conductor conductors cones confer conference confident confined conformal conformity conic conical coniferous conifers conjugation conjunction connecting connection connections connective connectivity consecutive conservative consider constancy constantly constrains constraint constriction constrictive constrictor constructing construction contact containment contains content contestant contiguous continent continental continents continues continuously continuum contours contract contractile contracting contraction contracts contradiction contrails contrasts controller controls conus convecting convection convective convectively convenience convenient convention converge convergence convergent converges converging conversation conversion converted converter convex convulsion cooked cooker cooking cooler cools cooper copper copulations cords core cores corey corms corner corneum coronal coronaviruses correction cortez cortical cosine costing coterminal cotransport cough coulombic count covalently crack cramer crate cratered crates crayons creates creation creature credence crenation crescere crest cretaceous cretacious crew crime criminal critically crocodile crocodiles crocodilia crocodilians crops cross crown crows cruising crushing crusta crustal crustose cryolite cryosphere crystallographic cube cubes cubit cure cured curie curies curium currency currently curve curved curves cute cyan cyanohexane cyclic cyclin cycling cyclo cyclohexa cyclohexanol cyclohexene cycloid cyclone cyclones cyclooctane cyclopentane cylon cytokine cytokines cytoplasmic cytosine cytoskeletal dammed dancer darkness darth dating dative davisson deactivation deal deals deamination debra deca decagon decagram decameter decane decarboxylase decarboxylate decelerate deceleration decided decimeter decision declared declination decline declined declines decompose decomposed decomposes decompression decoy decrease decreased decreases decreasing deduce deduced deduction deductive defective defendant deficiency defined defining definite deflation deflect deflection deflections deformation defragmentation degeneracy degenerated degeneration degenerative dehydration dehydrogenation deinos deionization delay deletion delocalized demersal demographic demography demos dendrimer dendritic denisty denitrification dens dense denser denver deorbiting dependant depended dependence dependent depending dephosphorylation depiction depolarization depositing deposition depositional depresses depressing depth desalination descendent descending descent desorption dessert desserts destination destined destruction destructively detail detect detection detective deter detergent developmental diabetes diagnosis dialysis diamagnetic diamagnetism diamine diastolic dicarboxylic dichloride dichlorine dicotyledon dielectric dies diethyl diethylene diets different differentia differentiable differentially differentiate differentiation diffusing diffusion difluoride difluorine difunctional digest digested digesting digestion digestive digests digging digitus dihydrogen dikes dilation dilution dimension dimensions dimer dimers dimes dims diner dinitrogen dinner dinucleotide dione diphosphate diploidy dipped diprotic directing direction directional directionally directions disassociation disaster discharged discriminare diseased disordered dispersing dispersity dispersive disrupting disruption dissection dissociating dissolved distant distinct distributing distributive diuretic diver diverge divergence diverging diverse diversity diverted diverter diverts dives divide divided dividendus divider dividere divides dividing division divisor docking doesn doing domes dominance dominant dominantly dominate doming donation dosing doubled doublet doubly downwind draft drain draining drake drawing dredging dressing drifting drill drinking driver drove dumped dumps duration durations earnings ears east easter easterlies eastern eater eaters eating eclipse eclipsed ecliptic ecology ectoderm ectotherm ectothermic ectotherms edge editing edson education edwin efferent efficient efficiently effusion effusive egestion eight either ejection ejections elastic elasticity elastin elder electric electrically electrician electro electrode electrodes electrolytes electrolytic electrolyzed electrolyzer electromagnet electromagnetic electromagnetism electromagnets electron electronic electronics electrons electrophilic elemental elevate elevation eliminating ellipse ellipses elliptic elution embedded embryophyta embryophytes emerge emerged emergence emergency emerges emerging emission emptying emulsify emulsion enantiomeric enantiomerism endocrine endocytosis endoderm endodermis endoplastic endoscope endoskeleton endosome endosperm endosymbionts endosymbiosis endosymbiotic endotherm endothermic endotherms endothermy endpoint energy enhance enhanced enhancer enhancers enhances enormous enter entered entice entropic envelope enveloped envelops environment environmental environments enzyme eosinophilic epidemic epidermal epithelia epithelial epithelium epstein equations equator equilibium equillibrium equines equitorial eradication ergon ergosphere erin erupting eruption erwin escent esker estate estimation estimations estivating estivation estrogen eternal ethane ethanol ethene ether ethers ethoxide ethyl ethylamine ethylbenzene ethyne eubacteri eubacteria euchromatin eukarya eukaryota eukaryote eukaryotes eukaryotic eurasia europa europan europe eutrophic evaporate evaporated evaporates evaporating evaporation evaporative evaporator even ever evolution evolutionarily excessive exchange exchanged exchanges excision excites exciting exclusion exclusive excretion exergy exerting exertion existent existing exit exiting exits exocrine exocytosis exonuclease exoskeleton exosphere exothermic expansion expansive expends experiement experimental experimenter expiration explanation exploiting exploring explosion explosive exponentially exposing expression expulsion extension extensional extensive exterior external extracted extraction extractions extrinsic extrusion extrusive eyeball fabrics facilitate facilitates factorial factoring factors factory fallen famine farads faraway farther fasten father fathers faulty fauna favorite fearing feathered feature features fecal feeding feeds feeling fens ferre ferrel ferrell ferret ferris ferromagnetic fetal fever fibrous fication fiction fictional fields fight fighting filament filamentous filaments filed filing filled filtration finches finding finds finer finite firewood fissio fission fist fitting fixed fixers fixing flagellin flakes flame flames flask flattening fleeing flesh flight flips floated flock flood floor florida flotation flounder flour flower flowers flowing fluor fluoresce fluorescein fluorescence fluorescent fluorescently fluorescing fluoride fluorides fluorinate fluorine fluorite flush focal focus foliage foliation follow food forced formal formatism formulation forth found fountain four fours fracking fractio fraction fractional fractions fractured fram framed france franck frank frazil freeze freezing french frequent frequently friable friction frictional fringing front frost fruiting fruity fumarate functiofn function functional functionally functions funds funnel fusio fusion gain galilei galileo gallbadder games gametocyte gases gasses gaster gastric gastrin gastropod gastropods gates gathers gauss gave gearing gears gemstone genera generalization generate generated generates generating generation generations generator generic genes genesis genetics genius genos genotype genus geocentric geographic geography geometric geometries geometry georges geosphere geotherm geothermal geothermally geranium germanium germinal germs getting gibbus gigabyte gilled glacies glaes gland glass glasses glassy glast glia gliding globules glowing glucagon glutamate glutamic glycemic glycerin glycerine glycerol glycogen glycol glycolytic gowns grabs grade grading graduate graduation grain grana grand granite grant granulated granum grape graphed graphene graphic graphing graphite graphy grass grating gravels gravitation gravitationally greater greek greenest greening greenish grind grinding groin gross grove grown grows guiding gumball hacking hadros hair hale halide halley halophile halved halves halving hammered hands haploidy hard hardens hardest hardiest harm harmless harmonia harmonic harness harry hart have hawaii hawaiin heading healing healthy hear heard hearing hears heartworm heat heaters heath heating heave heaves heaving hedge hedron height helical helices helicity helio heliosphere helped hematite hemizygous hemolymph hemophiliac hence henri hepta heptane heptene herbivore herbivores here heritable herring hershey hess heterogenous heterologous heterotroph heterotrophic heterotrophs heterotrophy heterozygote heterozygotes hexagon hexagons hexanal hexane hexanol hexene hexyne highs histamine histidine histogram histos hitting holder holds holes hologram holography holts homeostatic homes hominid hominids homogeneously homogenous homologous homologues homoptera hooked hooves hopes hoping horizontally hormonal hose hotter house howard hubble hummer humor humps hunts hybrida hydrated hydride hydro hydrochloride hydrogenating hydrogenation hydrogenous hydroid hydrologic hydrolysis hydrolytic hydrolyzes hydrometer hyperbola hyperbolic hypergiants hyperglycemia hypernova hyperthermia hypertonic hypochloric hypoglycemia hypothermia hypothesize hypothesizes hypotonic idea ideas ignite ileum ilium illinoian illness imagine imine imino immature immersion immunity impedance imperfect imperfecti implanting implied implosion importing imprinting improve improved improves impurity inability inactivation inactive inactivity incandescence incenter inches inclination incline inclined included inclusion incoming incompletely increase increased increases increasing incribed incubating incubator indefinite independent independently india indian indiana indicates indication indications indicative indicator indicators inducer inducing induction inductive inductor inductors inefficiency inefficient inertia inertial infect infected infection infections infective infects infer inference inferior inferred infesting infinite infinitely infinitus infinity infinityf inflated inflating inflation inflection information infra ingested ingesting ingestion inhalation inherited inhibit inhibited inhibiting inhibition inhibitor inhibitory inhibits inhomogeneous initial inject injected injection injections injective injects inland inlet inlets inoculating insect insecta inserted inserting insertion insolation inspiration instances instant insulate insulated insulation insulatory integral integrand integrity intensive inter intercellular intereference interferes interfering interferometer interferometry interferons interior interiors intermittency intermittently internal internally internet interneurons interphase interspecific intertial intertidal interval intervals intestinal intracellular intramembrane intraspecific intronic intrusive intuitive invasion invented invention inventor inverse inverses inversion inverted inverter inverters invested iodic iodide iodination iodine ions ireland irradiate irradiation irrational irregularly irreversible isles isobar isobars isolating isolation isometric isometries isometry isotherm isothermal isothermic isotherms isotonic isotype issue issues iteration ization janis jared jeans jilted join joins joint jointing joints joist joists jones jules jumps junction junctions kames kansas karat kerogen ketone ketose kevin kill killed killer kilogram kiloliter kinds kinematics kinesis klaus knobs knows lack lacking lactase lactate lactation lactic lactose ladder lagging lamella lamina laminar lamination lamins land landing lands lanolin large larger larges laser last late later lateral latest latitude latitudes latter layer lays lcross leach leaching leading leakage leaking leaning leans leased least leather leathery leaved leaving lectin ledge lending lengthy lennard lens lense lensing leopard lepton lepus less letting levee level lever levitation libration lice lier lies lifting ligament ligaments ligare ligase ligate ligating light lighten lighting lightning likes lime limitation limiting line linea lineae linear lined linen liner lines links linnaean linne linus lions lipase lipin listing liter lithification lithosphere lithospheres lithospheric live lived liver livermore livers lives llerian loading lobe lobes local localize location lock locking locus london lorenz lose loses loss losses loud louse lover lowe lower lowering lowers lubricates lumber luminiferous lumped lumps lunar luster lutenizing lynne lysogen lysosomal lysozyme mach macular mafic magellan magenta magic magitude magmatic magnes magnesia magnesium magnet magnetar magnetic magnetism magnetite magnetize magneto magnets main maine maintains maize maker makes making malarial male males malic mallus maltase maltose mammal mammalia mammalian mammals mammoths mandolin manere manganese manometer manure marc marco mare maria marie marine mariner mariners marle marlin marsh marsupial marsupialia marsupials martin masses massive master match mate mater material maternal mates mating matric matter mature maxillary maxine meal meals meaning means meats mechanically mechanism mechanisms media medial median medical meeting meets megabyte megamorphic meiosis meiotic melanin melon melting melts membraned membranous mental menus meridies mesenchymal meso meson mesos mesosphere mesospheric mesotrophic mesozoic meta metabolic metabolism metabolize metallic metals metamorphic metamorphism metamorphose metamorphosed metaphase meteor meteoric meteoro meteors meter meters methanation methane methanes methanol methodology methoxide methyl methylene methylpropene mexican michelle microboone microgams microgram microgrid microliter microscale microscope microscopes microscopic microscopy microtome microwatt midpoint might migmatite migration milankovich milder milestone milk mille milled milli millibar milliliters millimeter million millirem mine mined mines misses mission missions mississippian mist mites mitochondri mitochondrial mitosis mitter mixes mixture mobility modal mode moderate moderated moderates moderator modes modifier modifies modulating modulation modules mohs moisturize molality molar molarity molding molecula molecular molecule molecules moles mollusca molluscan mollusk mollusks molting moment momenta moments moneran money monoamine monoceros monoclinic monocot monocots monocular monocyte monocytes monogram monomeric monotrema mons month months moons moose morel morgan morse mortality mosquitoes most moth mother motile motility motional motor mound mounds mount mountainous mounting mouth mouths movement mower multiplication multiplied multiplier multiplies multiply multitude muscular musculus mutation mutations mutualists mycorrhizal nadh nadp nail names nanometer naphthalene narrow nation nations native nature nautiluses nearing nearly nears nebraskan nebula nebulae nebular nebulas needs negation negative negatively negatron nematoda nematode nematodes neogene nephrons neptunian nesting neural neuro neuron neurons neutral neutrino neutrinos neutro neutron neutrons never newtons niches niels night nitrate nitric nitride nitrification nitrile nitrite nitrogen nitrogens nitrous node nodus noether nonane nonconformity normal normally northeast northeastern northerly northern northwest northwesterly noses notation notes notion notocord nova nuclei nucleic nucleo nucleoid nucleoids nucleolus nucleons nucleotide nucleus nutation nutrition oases oblate observation observed observer observes obsolete obstructive occlusion occulted occured occurence occurences oceans oceanus octahedron octane octans octant octants octave odes oils olber older oleum omasum oncogene oncoming ones onion onions ontogeny oocyte opened opener opens operate operated operates operation operator operators opponent opposite opposition oralis orange orbits order ores organic organizational organize organo organs original orion orogen orogenic orogeny orographic oscillate oscillated oscillates oscillating oscillation oscillator oscillatory osetoblasts osmolality osmolarity ossification osteoblast osteoblasts osteoclast osteoclasts oswald other otswald otter outer outlets oviparous ovulation oxidative oxidization oxidize oxidizer oxidizers oxidizes pace pacific pacing packing pain paint painting paints pairs paleoproterozoic palin pane pangea panning pant panting pants parabola parabolic paraboloid paradise parahelion parallax parallel parallelos paralogous paralysis paramagnet paramagnetic paramagnetism parameter parasites parasitic parasitize parch parenchymal parent parental parhelion parking partial particula parties party passenger patent paternal patio paul payment payments pegmatite pegmatitic pelites pendulus penetration penicillium pennsylvanian pentane pentene pentoxide peptides peptido percentile perchlorite perfect peri pericyclic perihelion period periods periphery peroxidase peroxide perpendicularly perpendiculum pertains perturb petal petals peter petra petrification petro pfund phage phased pheno phenophthalein phenotypic phobic phono phonon phonons phosphane phosphatase phosphate phosphates phosphide phosphine phosphite phosphor phosphorescent phosphoric phosphoros phosphorous phosphorus photic photo photoautotrophic photoelectron photolytic photon photonic photons photoperiods photosynthes photosynthesize photosynthetic photsynthesis phrase phyllite phyllitic physically physician picking pickles picogram picometer picometers picture pigment pigmented pigments pike piles pines pint pints pinworm pion pions pipe piped pipes pistons pitting place placement placental places placing plan plane planes planet planets plank planks planktonic planktos planning plano plans plant plantar planting plants plasm plasmas plasmids plastic plasticity plastics plastid plastids plastikos plate plateaus plated plating platonic platy platyhelminths player plays pleiotropic pleiotropy pleitropy plotting plowing plum plumb plutinos pluton plutonic plutonism plutonium plutons poales pocket pogson point pointing points poison poisson polar polarity polarizer polarizers poles pollution polus poly polymerizes polymers polypeptides polyploid pond ponds pons poplar population pores porphyra portion poses positing position positional positioned positions positive positively positron positrons possum postulation posture potentially pound pours powder power powering powers practically practice practiced practices praecipitare prank precess precipitate precipitated precipitates precipitating precipitation precipitator precision predation predator predicting prediction predictive predictor predicts pregnant present presented presents preserve preserved price pricing priestly prieta primates primer principal principally principle print printing prion prions prior private prize probe procession produce produced producer producers produces producing production productive progeny prograde program progress progressing projection projects prokaryote prokaryotes prokaryotic promote promoted promotes prone propane propanol propase propel propene proper prophage prophages prophase propose propyl protease protect protection protects proteolysis proteus protic protist protists proto proton protons protostar protozoa proved proven provide proximal pseudopod pseudopoda pseudopodia pseudopods pubic publication pudding pulled pumps pupillary purified purine purines purity pyloric pyramid pyramidal pyramids pyroclast pyroclastic pyroclasts pyroelectric pyrolysis quadruped quadrupled quadrupole quantus quart quartered quarts quartus quartzes question quotiens rack radi radial radian radians radiant radiate radiated radiating radiation radiational radiative radiator radical radicals radii radio radioactive radioactively radios radium radius radix ragworm rain raining rainstorm raise raises rake raleigh rance ranch rang range ranging rank raptors ratfish rating ratio ration rational rationale rayon reabsorption reactance reacting reactio reaction reactions reactivation reactive reactivity reactor reacts reading reads real rearth reassortment rebuilding receive received receives recent reception recession recover recovered recovers recurrence recursive redirection reduce reduced reduces reduction reductive rees reflecting reflection reflective reflector refracting refraction refractions refractive refractor refracturing refreezing regenerate regenerated regenerating regeneration register regression regular regulating regulator regulators reheated reinjection reionization rejecting rejection relate related relating relation relative relatively relativus relaxation release releaser releases remaining remanance remember remineralization remnant remover rendered renewal repeated reporting repose reprocessing reproduction reproductive reproductively reptilia repulsion resection reserver residing resist resistant resistence resister resistere resists resolution resolutions resonance resonant resonate respirators respond responds ressner restoration restrict restricting retain retains retention reticular retina retinal retinol retroviral retroviruses reusing reveal revealed reverse reversed reverses reversibly revision revolution revolutions rhenium rhizoids rhizopoda rhyolite rhyolitic ribose ribosom ribosomal ribosome ribosomes ribososmes ribozyme ribozymes riddle ride rider rides ridge ridged rift rifting right rigs rime ringing rings risen risks river roberto robots robust rock rocket rockfall rocking rocks roles roman roofs rooms roses rotating rotation rotational rotations rotator rotifers rotovirus rots rough roughy round rounder rounds rover rubbed ruler ruminant ruminata runge rupes russel russian rust saber sacs sagitarrius sahara sail sailing salary sale saliva salivate salivation saltation salty sample sandy sapling saprophyte sara sars saturare saturate saturated saturates saves sawed scala scale scaled scaling scaly scanning scars scent schwarschild schwartzschild schwarzchild schwarzschild sclerenchymal sclerids scope scored scores scotia scraps scratching screeching scrunch seagrass sealing seals seam search seating secant seclusion secretion section sector sectors sedges seed seedling seeks seems seeps sees segments seining selecting selection selections selective selenic selenide selenous self sell selling sells sending sends senescent sense sensing sent sequenced serve serves services serving setting settling several sexual shade shading shaft shafts shake shakes shale shales shall shallots shape shapes shar share sharing sharp shattering shearing sheds sheen sheep sheet shelf shell shells shelly sherry shines shiny shipping shirt shirts shistosomiasis shoot shore shores shorted shorten shot should showed showing shrike shrubs sick siderian sides sieves sight silica silicide silicon silicone silky silvery simpler simplex simplification simply simulate simulated simulating simulation sina sines singers singing singlet singly sinus sinusoidal sits sitting situated situation sixteen skate skates skeleton sketching slack slams slant slash slate slave sleep sleet slice sliceosomes slicing slide sliding slight sloped sloping slower slowing smaller smell smelling smelting smokes snare sneezing snell snick soar social sofar soils solar sold solder solenoid soles solitary solute solution solvated solvation solver soma sonar sonare sonic sonication sore sores sort sound sounding sounds sourced south southeast southerly southern southwest southwestern spaced spacex spacing spain spallation spark spear special specified specifies specify spectra spectrin spectrometer spectroscope spectroscopic spectrum speeds spend spending sperma sphene sphenoid spherical spica spice spiculum spikes spiking spilling spin spina spinal spindles spine spined spinning spins spiny spiral spiralis spirals spires spirillus spite spits splendid splicing splits splitting spoke spokes spongy spontaneously spore spores sporocyte sports sporulation spotting spring springy sprint sprinter sprinting square squared squares stability stable stack stage stages staining stairs stalactite stalactites stalagmite stalagmites stall stance stand standing stands stapes stare staring stark starling starlings start starting starts starving stat state stated states stating station stations statue statues status staying stays steak steal steam steamed stearic steep steer steering stele stem stemming step stepping stereoisomerism stereoisomers sterilize sterilizing sterling sterols stice sticky stigma stimulate stimulates stimulation sting stinging stink stipes stirring stock stokes stoma stomal stomatal stomate stones store stored stores stories storing storms stormy story stoves strain strata strath stratifies stratospheric stratovolcano stratovolcanoes streak streaks stream streams strengthen string strip stroke strokes stroma strong strs structural structurally structure structured structures stuck stucture sturdy subducting subgroup subjective successive sucrase sucrose suffers sugary sulfate sulfide sulfite sulfur sunlit sunsets superficial supernova superoxide supersymmetric suppress suppressed suppresses sure surgical sweat sweep sweet swell swelling swells swept swift swinging swings swirling symmetric synclinal syncline synclines synclinic synonyms synthase synthesize synthesizes synthetase synthetic tablet tails takes taking tallest tally tamine tannic tanning tapeworms tapping tarnish taxes taxis team teams tearing tears teats technical tells telocentric telomerase telophase temperate temperature template temporary tension tensions tenth tera terabyte teres term terminal terminals terminase terminate terminated terminates termination terminus termites ternary terra testes testing tests tether tetrad tetrahedra tetrahedral tetrahedron tetraoxide tetroxide texts thallophyte them theorema there therm therme thermo thermocline thermohaline thermophilic thermotropism these thigmotropism thompson though threat three threes through thunderstoms thyroxin thyroxine tick tides ties tight tiled tiles tillite tilting timed timer times tingle tires titanite titin titrate titrating toadfish toll tomography tones tonic tools topographic topography tornado tornados torsional tosses totality totient totipotency totter tough tower towering towers trace tracheal tracing tracking tract trails train trains trait traits transciption transcriptional transcriptome transcripts transfect transfer transferase transfers transform transformative transformed transformer transformers transforms transgressive transition transitional transitive transitory translating translation translational translationally translations translocation transmit transport transportation transported transporter transporters transports transpose transversal transverse trapezoidal trapoxin traverse trawls treasure treat treats trematoda trenches trials triangular tries trifluoride trioxide triphosphate triple tripled triples triplet triply triprotic trituration troglobite trophic tropospheric trough trove truck tsquared tube tuber tubers tubes tuesday tumor tuner tunes tunnel turbidite turbulent turned tychonic typical tyrosine ulna uncertain uncharged uncompetitive unconcentrated uncontrolled understood undulator union unity universal universally universe unpolarized unreactive unrefined unsaturated unstratified unsymmetrical uranium urbain urbanization ureter urethra urine ursa utility vacuol valance valles valley valleys valuable valued values valve valves vantage variance variation varves vary varying vascular vasodilator vault vectors veils velocitas venation venous vent ventral ventricle ventricles ventricular vents venturi ventus venus verified version vertebrates vertical vertically vertices vesicular vestigium viable vibration vibrational vibrations vines violating violation violent virga virus visibly vision vitro vitus viviparous volcanism volcano volcanos volta voltaic vomiting vortex vortices wafer wages wails walls waning warming warning wasting water watery waxes wearing wears weather weathers wedges weeds wegner weigh weighs weight wells western whale where while whirling widow winding winds windy wines wings winner wins wiring wisconsinan with witness worse worth wound wounds wrench write writing xeno xenolith xerothermic yarrow years yeast yield youth zation zipper zonation zone zones zygomaticus zygomycota zygotic'.split(' '));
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

  // Split a list, but never inside brackets: "(1, 2) and (3, 4)" is two items.
  function splitTop(s, separator) {
    const out = [];
    let depth = 0, last = 0;
    for (let i = 0; i < s.length; i++) {
      if ('(['.includes(s[i])) depth++;
      else if (')]'.includes(s[i])) depth--;
      else if (depth <= 0) {
        const m = s.slice(i).match(separator);
        if (m) {
          out.push(s.slice(last, i));
          last = i + m[0].length;
          i = last - 1;
        }
      }
    }
    out.push(s.slice(last));
    return out.map(x => x.trim()).filter(Boolean);
  }

  const SEMI = /^\s*;\s*(?:and\s+|or\s+)?/;
  const COMMA = /^\s*[;,]\s*(?:and\s+|or\s+)?/;
  const ANY = /^(?:\s*[;,]\s*(?:and\s+|or\s+)?|\s+(?:and|or)\s+)/;

  // The answer's own items: split on ";" if it has any, else ",", else "and"/"or".
  function listItems(s) {
    for (const separator of [SEMI, COMMA, ANY]) {
      const items = splitTop(s, separator);
      if (items.length < 2) continue;
      // "Strong, weak and electromagnetic": the last comma was left out.
      if (separator === COMMA && !/[,;]\s*(and|or)\s/.test(s)) items.push(...splitTop(items.pop(), ANY));
      return items;
    }
    return [s];
  }

  // What the player typed, split so that it has n items.
  function splitInto(s, n) {
    for (const separator of [SEMI, COMMA, ANY]) {
      const items = splitTop(s, separator);
      if (items.length === n) return items;
    }
    return null;
  }

  // "sine = -15/17", "vertex: (1, 2)", "radius 5".
  const LABEL = /^((?:[a-zπ][a-z0-9π-]* ){0,4}[a-zπ][a-z0-9π-]*) ?[=:] ?(.+)$|^(radius|center|mean|median|slope) (.+)$/;
  function labelled(x) {
    const m = x.match(LABEL);
    return m ? { full: x, label: m[1] || m[3], value: m[2] || m[4] } : { full: x, label: '', value: x };
  }

  // Order matters when the question asks for one.
  const ORDERED = /\brespectively\b|\brank\b|\barrange\b|\bchronolog|\bin (what |the )?(correct )?(order|sequence)\b|\b(increasing|decreasing|ascending|descending) order\b|\border (the|of|from)\b|^order\b|\b(put|place) the\b|\bfrom (the )?(first|lowest|highest|least|most|smallest|largest|shortest|longest|oldest|youngest|earliest|softest|hardest|narrowest|innermost|outermost|closest|nearest|farthest|furthest)\b[^.?]*\bto\b|\bfrom the one\b|\bfrom (the )?(outside|inside)\b|\b(outside|inside) to\b|\bleft to right\b|\btop to bottom\b|\bprogressing\b|\b(smallest|largest|least|greatest) and (the )?(smallest|largest|least|greatest)\b|\b(first|next) (two|three|four|five|2|3|4|5) terms\b/;
  const UNORDERED = [
    /\ball of\b|\bidentify\b|\bby number\b/,
    /\b(which|what|name|list|give)( are)?( the)? (two|three|four|five|2|3|4|5)\b/,
    /\b(names of|made up of what|consists? of what)\b/,
    /\b(two|three|four|five) (main|primary|major|types|kinds)\b/,
    /\b(name|list|give) all\b|\bwhat (other )?(two|three|four|2|3|4)\b|\b(only|other) (two|2)\b|\btwo other\b/,
    /\bwhat are (all )?(the )?(\w+ ){0,2}(names|terms|products|reactants|factors|intercepts|x-intercepts|x-coordinates|numbers|integers|functional groups)\b/,
    /\b(what|which) (\w+ )?(quadrants|isotopes|layers|planets)\b|\bname the (equinoxes|components)\b/,
    /\b(solutions?|roots|zeros|zeroes|prime factors|linear factors|points? of intersection|asymptotes|critical (numbers|points))\b/,
    /\b(at|for) (what|which) (real |positive |negative )?(values?|times?|numbers?|integers?|x)\b/,
    /\bwhat (months|elements|gases|planets|products)\b|\b(\w+) or \2s\b/,
    /\b(all|the) (real |possible )?values\b|\bpossible (values|lengths)\b|\bsolve\b/,
  ];

  function anyOrder(question) {
    const q = String(question || '').toLowerCase();
    if (ORDERED.test(q)) return false;
    // Solving a system gives x then y: swapping them is wrong.
    if (/\bsystem of (\w+ ){0,3}equations\b|\bfollowing system\b/.test(q)) return false;
    return UNORDERED.some(re => re.test(q));
  }

  // The "1) Pyruvate; 2) ATP; 3) NADH" choices inside a question.
  function choices(question) {
    const parts = fold(question).split(/(?:^|[\s:])([1-9])\)\s*/);
    const list = [];
    for (let i = 1; i + 1 < parts.length; i += 2) {
      if (Number(parts[i]) !== list.length + 1) return [];
      let text = parts[i + 1];
      if (i + 2 >= parts.length) text = text.split(/\. |\?/)[0];
      list.push(text.replace(/[;,.]\s*(and)?\s*$/, '').replace(/\s+and$/, '').trim());
    }
    return list.length > 1 ? list : [];
  }

  // "All", "1, 3" or "pyruvate and NADH" as choice numbers. Null if it isn't that.
  function numbersFor(s, list) {
    if (/^all( (of )?(them|these|the above|[2-9]))?$/.test(s)) return list.map((_, i) => i + 1);
    if (/^none( of (them|these|the above|the [2-9]))?$/.test(s)) return [];
    const number = part => {
      if (/^[1-9]$/.test(part)) return Number(part) <= list.length ? Number(part) : null;
      const i = list.findIndex(x => sameItem(part, x));
      return i === -1 ? null : i + 1;
    };
    const tries = [[s], splitTop(s, SEMI), splitTop(s, COMMA), splitTop(s, ANY), s.split(/[\s,;]+|\band\b/).filter(Boolean)];
    for (const items of tries) {
      const found = items.map(number);
      if (found.length && found.every(n => n !== null) && new Set(found).size === found.length) return found;
    }
    return null;
  }

  // "Name two of the three", "Give one of the linear factors": when more are
  // listed than the question asks for, any of them will do.
  const COUNTS = { one: 1, two: 2, three: 3, four: 4, five: 5 };
  const ASKS_FOR = [
    /\b(?:name|give|list|state|identify|provide)\b[^.?!]{0,30}?\b(one|two|three|four|five) of\b/,
    /\b(?:name|give|list|state|identify|provide)(?: any| at least)? (one|two|three|four|five)\b/,
    /\bwhat is (one) /,
  ];

  function howMany(question) {
    const q = String(question || '').toLowerCase();
    if (/\ball\b/.test(q)) return 0;
    for (const re of ASKS_FOR) {
      const m = q.match(re);
      if (m) return COUNTS[m[1]];
    }
    return 0;
  }

  // Exactly n different items off the answer's list.
  function pickedFrom(given, answer, question) {
    // "Any two of the following: ATLAS, CMS, ..." (folded to "any 2 of")
    const lead = answer.match(/^any ([1-5]) of(?: the following)?\s*:\s*/);
    const n = lead ? Number(lead[1]) : howMany(question);
    if (!n) return false;
    const list = lead ? answer.slice(lead[0].length) : answer;
    // With commas, "wheel and axle" is one item. Without them, "or" separates.
    const left = /[,;]/.test(list)
      ? list.split(/\s*(?:;|,(?!\d{3}\b))\s*(?:and\s+|or\s+)?/).filter(Boolean)
      : list.split(/\s+(?:and|or)\s+/);
    const total = left.length;
    if (total <= n) return false;
    const take = part => {
      const i = left.findIndex(x => sameItem(part, x) || sameItem(part.replace(/^\((.*)\)$/, '$1'), x));
      if (i !== -1) left.splice(i, 1);
      return i !== -1;
    };
    const parts = given.split(/\s*[,;]\s*(?:and\s+|or\s+)?/).filter(Boolean);
    return parts.every(p => take(p) || p.split(/(?:^|\s+)(?:and|or)\s+/).filter(Boolean).every(take)) &&
      total - left.length === n;
  }

  function checkList(g, a, question) {
    if (/^-?\d+ and \d+\/\d+$/.test(a)) return false; // a mixed number
    const items = listItems(a);
    // "Keq = 0.75" can be typed as just 0.75.
    if (items.length === 1) return labelled(a).label !== '' && sameItem(g, labelled(a).value);
    let typed = splitInto(g, items.length);
    if (!typed && items.every(x => /^\d$/.test(x))) typed = g.split(/[\s,;]+|and/).filter(Boolean); // "1 3 4"
    if (!typed || typed.length !== items.length) return false;
    const want = items.map(labelled), got = typed.map(labelled);
    const fits = (x, y) => {
      if (sameItem(x.full, y.full) || sameItem(x.full, y.value)) return true;
      if (x.label && y.label && !x.label.split(' ').every(w => y.label.split(' ').includes(w))) return false;
      return sameItem(x.value, y.value);
    };
    if (want.every((y, i) => fits(got[i], y))) return true;
    // Different labels (sine, tangent) may only swap places if they were typed.
    const mixed = new Set(want.map(x => x.label)).size > 1;
    // "6 protons, 6 neutrons": each item says what it is.
    const named = items.every(x => /^\d[\d./]* [a-z]{3,}/.test(x)) && !ORDERED.test(String(question).toLowerCase());
    if (mixed ? !got.every(x => x.label) : !(named || anyOrder(question) || / or /.test(a))) return false;
    const left = [...got];
    return want.every(y => {
      const i = left.findIndex(x => fits(x, y));
      if (i === -1) return false;
      left.splice(i, 1);
      return true;
    });
  }

  function checkTyped(given, answer, question) {
    // "Newton(s)" and "(-5)/13" mean "Newtons" and "-5/13".
    const tidy = s => fold(s).replace(/([a-z]{3,})\(s\)/g, '$1').replace(/\((-?\d+)\)\//g, '$1/');
    let g = tidy(given), a = tidy(answer);
    if (!g) return false;
    // "1) Green; 2) Purple": the numbers are only labels.
    const unlabel = s => /^1\) /.test(s) ? s.replace(/(^|[,;]\s*)\d\)\s+/g, '$1') : s;
    g = unlabel(g); a = unlabel(a);

    if (sameItem(g, a)) return true;
    if (pickedFrom(g, a, question)) return true;

    const q = String(question || '').toLowerCase();
    if (/\bhow many\b/.test(q) && ((a === 'none' && g === '0') || (a === '0' && g === 'none'))) return true;

    // "Carbon dioxide (CO2)": either name. A roman numeral is part of the name.
    const both = a.match(/^([a-z -]{3,}?) ?\(([^()]+)\)$/);
    if (both && !/^[ivx]+$/.test(both[2]) && (sameItem(g, both[1]) || sameItem(g, both[2]))) return true;

    // "Cilia or pseudopodia": either one is right.
    if (/ or /.test(a) && !/[\d=]/.test(a) && a.split(' or ').some(part => sameItem(g, part))) return true;

    const list = choices(question);
    if (list.length) {
      const want = numbersFor(a, list), got = want && numbersFor(g, list);
      if (got && got.length === want.length) {
        if (got.every((n, i) => n === want[i])) return true;
        if (anyOrder(question) && got.every(n => want.includes(n))) return true;
      }
    }
    return checkList(g, a, question);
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
