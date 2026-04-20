/* Course readings live in ../Readings — links open local files when served from repo root. */
window.TIMELINE_DATA = {
  eras: [
    {
      id: "reason-and-number",
      label: "Reason, number, and the human machine",
      range: "roughly 17th–19th centuries",
      intro:
        "Long before electronic computers, European thinkers linked mathematics, social order, and governance. Later industrialists imagined mechanical intelligence in factories and ledgers. This strand matters for AI history because it shows how “intelligence” became a quantifiable, sortable object long before neural networks.",
      events: [
        {
          yearLabel: "Enlightenment calculi",
          title: "Reason as a formalizable system",
          teaser:
            "Paul Erickson traces how Enlightenment visions of reason helped normalize abstract, rule-like pictures of thought—preconditions for later dreams of mechanized cognition.",
          detail:
            "The course pairing of Enlightenment reason with later information-age politics invites us to ask when “rationality” slid toward mere calculability.",
          readings: [
            {
              file: "PaulErickson-EnlightenmentReason.txt",
              shortTitle: "Paul Erickson — Enlightenment reason",
              note: "Primary course anchor for early modern calculative reason.",
            },
          ],
          tags: ["critique"],
        },
        {
          yearLabel: "c. 1869–1900s",
          title: "Galton, heredity, and the politics of measurement",
          teaser:
            "Francis Galton’s projects linked statistics to human worth, helping forge populations that could be ranked, screened, and governed by number.",
          detail:
            "Galton’s legacy is not a footnote to AI: it is part of the deep history of treating human traits as modelable variables—later echoed in scoring, risk, and classification systems.",
          readings: [
            {
              file: "FrancisGalton-HeredityTalentAndCharacter.txt",
              shortTitle: "Francis Galton — Heredity, talent, and character",
              note: "Connects eugenics-era measurement to modern predictive logics.",
            },
            {
              file: "ChrisWiggins-TheStatisticsOfTheDeviant.txt",
              shortTitle: "Chris Wiggins — The statistics of the deviant",
              note: "Bridges historical statistics with contemporary data ethics.",
            },
          ],
          tags: ["labor", "critique", "data-ml"],
        },
        {
          yearLabel: "1832; expanded 1835",
          title: "Babbage on machinery, economy, and mental labor",
          teaser:
            "Charles Babbage treated factories and algorithms as sites where thought could be reorganized—an early imagination of distributed calculation.",
          detail:
            "Simon Schaffer’s reading of Babbage stresses how “intelligence” could be parsed through engines, division of labor, and spectacle—not only through equations.",
          readings: [
            {
              file: "BabbageCharles-OnTheEconomyOfMachineryAndManufacturers.rtf",
              shortTitle: "Charles Babbage — On the economy of machinery",
              note: "Industrial-era reflection on mechanized cognition.",
            },
            {
              file: "SimonSchaffer-BabbagesIntelligence.rtf",
              shortTitle: "Simon Schaffer — Babbage’s intelligence",
              note: "Historiographic lens on Babbage’s performances of reason.",
            },
          ],
          tags: ["labor", "symbolic-ai"],
        },
        {
          yearLabel: "1867 (publication context)",
          title: "Marx on machinery and living labor",
          teaser:
            "Capital’s chapters on machinery describe how technical systems reorder bodies, skills, and time—questions that return whenever AI systems reorganize work.",
          detail:
            "Reading Marx alongside AI history foregrounds extraction, deskilling, and resistance—not only efficiency curves.",
          readings: [
            {
              file: "Marx-CapitalVolumeI.rtf",
              shortTitle: "Karl Marx — Capital, Volume I (machinery excerpts)",
              note: "Materialist frame for automation and labor.",
            },
          ],
          tags: ["labor", "critique"],
        },
        {
          yearLabel: "Early 20th c.",
          title: "Intelligence testing and the administrative state",
          teaser:
            "Lewis Terman’s Stanford-Binet work helped institutionalize IQ as a bureaucratic instrument—an ancestor to later algorithmic sorting.",
          detail:
            "Paul Edwards connects Army Alpha tests to immigration restriction: psychometrics as a technology of the state.",
          readings: [
            {
              file: "LewisTerman-UsesOfIntelligenceTests.txt",
              shortTitle: "Lewis Terman — Uses of intelligence tests",
              note: "Primary source on testing culture.",
            },
            {
              file: "PaulEdwards-TheMachineInTheMiddle.txt",
              shortTitle: "Paul N. Edwards — The machine in the middle",
              note: "Cold War psychology chapter; IQ tests and militarized knowledge.",
            },
            {
              file: "DataIntelligenceAndPolicy.txt",
              shortTitle: "Data, intelligence, and policy",
              note: "Course synthesis on metrics and governance.",
            },
          ],
          tags: ["labor", "military", "critique"],
        },
      ],
    },
    {
      id: "war-cybernetics",
      label: "World War II, cybernetics, and the closed world",
      range: "1940s–1950s",
      intro:
        "Anti-aircraft fire control, radar, and servomechanisms turned human operators into links in prediction loops. Norbert Wiener and collaborators generalized feedback into a science of “cybernetics,” while Shannon redefined signals in ways that bracketed meaning. Paul Edwards argues these were not neutral metaphors: they braided psychology to command-and-control.",
      events: [
        {
          yearLabel: "1943",
          title: "“Behavior, Purpose, and Teleology”",
          teaser:
            "Rosenblueth, Wiener, and Bigelow reframed goal-directed action as feedback—applicable alike to torpedoes and organisms.",
          detail:
            "The paper is often cited as a founding text of cybernetics, linking wartime engineering to philosophical questions about purpose.",
          readings: [
            {
              file: "PaulEdwards-TheMachineInTheMiddle.txt",
              shortTitle: "Paul N. Edwards — The machine in the middle",
              note: "Detailed history of the Macy conferences and servomechanisms.",
            },
            {
              file: "NobertWiener-TheHumanUseOfHumanBeings.txt",
              shortTitle: "Norbert Wiener — The human use of human beings",
              note: "Popular sequel to Cybernetics; social and ethical warnings.",
            },
          ],
          tags: ["military", "symbolic-ai"],
        },
        {
          yearLabel: "1946–1953",
          title: "Macy conferences: minds, machines, and mixed metaphors",
          teaser:
            "Interdisciplinary gatherings staged collisions between neurology, logic, anthropology, and the new digital computers.",
          detail:
            "Edwards shows how digital metaphors could overreach—even as they funded a generative research imaginary.",
          readings: [
            {
              file: "PaulEdwards-TheMachineInTheMiddle.txt",
              shortTitle: "Paul N. Edwards — The machine in the middle",
              note: "Macy conference narrative and Stroud’s “machine in the middle.”",
            },
          ],
          tags: ["military", "symbolic-ai"],
        },
        {
          yearLabel: "1948",
          title: "Shannon’s mathematical theory of communication",
          teaser:
            "Information became a probabilistic quantity—powerful for engineering, deliberately agnostic about semantics.",
          detail:
            "Edwards links Shannon’s wartime secrecy work (Project X) to later notions of encoding/decoding that shaped computer science practice.",
          readings: [
            {
              file: "PaulEdwards-TheMachineInTheMiddle.txt",
              shortTitle: "Paul N. Edwards — The machine in the middle",
              note: "Shannon, noise, and the Macy group.",
            },
          ],
          tags: ["military", "data-ml"],
        },
        {
          yearLabel: "1950",
          title: "Turing’s “Computing Machinery and Intelligence”",
          teaser:
            "Turing posed imitation as a pragmatic test and imagined machines that converse—a horizon that later chatbots would both fulfill and hollow out.",
          detail:
            "Edwards reads Turing alongside the layered “stack” of modern software: high-level languages made symbolic manipulation thinkable in new ways.",
          readings: [
            {
              file: "AlanTuring-ComputingMachineryandIntelligence.rtf",
              shortTitle: "Alan Turing — Computing machinery and intelligence",
              note: "Classic Mind article; imitation game.",
            },
            {
              file: "Edwards-ConstructingArtificialIntelligence.txt",
              shortTitle: "Paul N. Edwards — Constructing artificial intelligence",
              note: "Places Turing in the longer arc toward symbolic AI.",
            },
          ],
          tags: ["symbolic-ai", "critique"],
        },
        {
          yearLabel: "1940s–50s (labor)",
          title: "“When computers were women”",
          teaser:
            "Jennifer Light recovers the gendered division of programming labor—mathematical “knowledge work” rendered invisible in heroic origin stories.",
          detail:
            "Essential context for SAGE-era software factories and the mass training of programmers Edwards describes.",
          readings: [
            {
              file: "JenniferLight-WhenComputersWereWomen.rtf",
              shortTitle: "Jennifer Light — When computers were women",
              note: "Gender, labor, and early computing.",
            },
          ],
          tags: ["labor", "military"],
        },
      ],
    },
    {
      id: "naming-ai",
      label: "Naming “artificial intelligence”",
      range: "1955–1956",
      intro:
        "John McCarthy’s Dartmouth proposal coined the term, bundled ambitious problems (language, abstraction, creativity), and recruited a who’s-who of early researchers. The summer workshop is often treated as a creation myth—but Edwards shows symbolic AI emerging gradually from cybernetic brain models and the craft of programming.",
      events: [
        {
          yearLabel: "August 31, 1955",
          title: "The Dartmouth summer research proposal",
          teaser:
            "McCarthy, Minsky, Rochester, and Shannon wagered that “every aspect of learning or any other feature of intelligence” could be made precise enough for machines.",
          detail:
            "Attached statements preview neural nets, information theory, randomness-as-creativity, and McCarthy’s push toward machine-usable languages for conjecture.",
          readings: [
            {
              file: "McCarthy-AProposalForTheDartmouthSummerResearchProject.txt",
              shortTitle: "McCarthy et al. — Dartmouth AI proposal",
              note: "Primary document; coinage of “artificial intelligence.”",
            },
            {
              file: "Edwards-ConstructingArtificialIntelligence.txt",
              shortTitle: "Paul N. Edwards — Constructing artificial intelligence",
              note: "Critical historiography of the 1956 workshop.",
            },
          ],
          tags: ["symbolic-ai"],
        },
      ],
    },
    {
      id: "symbolic-institutions",
      label: "Symbolic AI, languages, and Cold War patronage",
      range: "1956–1970s",
      intro:
        "Newell and Simon’s physical symbol system hypothesis elevated software over neurons. Compilers and business languages turned computers into manipulators of symbols “of any type.” Meanwhile McCarthy’s timesharing vision braided AI work with interactive computing—then with ARPA’s command-and-control ambitions under J. C. R. Licklider.",
      events: [
        {
          yearLabel: "1956 onward",
          title: "From Logic Theorist to GPS",
          teaser:
            "Protocols and list-processing languages operationalized a research program: intelligence as search in symbolic spaces.",
          detail:
            "Edwards narrates the pivot from brain-like cybernetics to disembodied symbolic models—and the epistemic costs of that move.",
          readings: [
            {
              file: "Edwards-ConstructingArtificialIntelligence.txt",
              shortTitle: "Paul N. Edwards — Constructing artificial intelligence",
              note: "Newell, Simon, IPL, LISP, and the physical symbol system.",
            },
          ],
          tags: ["symbolic-ai", "military"],
        },
        {
          yearLabel: "1958–1963",
          title: "Timesharing, Project MAC, and “man-computer symbiosis”",
          teaser:
            "Interactive terminals reframed computers as conversational partners—while also answering military needs for real-time command.",
          detail:
            "Licklider’s 1960 paper crystallized a cyborg discourse that ARPA’s IPTO funded at scale, linking AI to networks and graphical displays.",
          readings: [
            {
              file: "Edwards-ConstructingArtificialIntelligence.txt",
              shortTitle: "Paul N. Edwards — Constructing artificial intelligence",
              note: "McCarthy’s timesharing; IPTO; Project MAC; ARPANET prehistory.",
            },
          ],
          tags: ["military", "symbolic-ai"],
        },
        {
          yearLabel: "1964–1966",
          title: "ELIZA and the shock of successful parody",
          teaser:
            "Joseph Weizenbaum’s Rogerian script showed how little machinery was needed for some people to treat a terminal as a person.",
          detail:
            "Weizenbaum’s later book widened the critique: when therapists reimagined themselves as “information processors,” ELIZA became a mirror for a mechanized self-conception.",
          readings: [
            {
              file: "Weizenbaum-ComputerPowerAndHumanReason.txt",
              shortTitle: "Joseph Weizenbaum — Computer power and human reason",
              note: "ELIZA narrative and moral philosophy of computing.",
            },
          ],
          tags: ["symbolic-ai", "critique", "labor"],
        },
        {
          yearLabel: "1967",
          title: "Dreyfus: embodiment versus GOFAI optimism",
          teaser:
            "Hubert Dreyfus attacked early predictions about chess and theorem proving, arguing tacit human skills resist formalization.",
          detail:
            "Weizenbaum later engaged Dreyfus as a fellow traveler against “man as machine”—even as their angles differed.",
          readings: [
            {
              file: "HubertDreyfus-WhyComputersMustHaveBodies.txt",
              shortTitle: "Hubert Dreyfus — Why computers must have bodies",
              note: "Phenomenological critique of classical AI.",
            },
            {
              file: "Weizenbaum-ComputerPowerAndHumanReason.txt",
              shortTitle: "Joseph Weizenbaum — Computer power and human reason",
              note: "Places Dreyfus in wider debates on computability of thought.",
            },
          ],
          tags: ["symbolic-ai", "critique"],
        },
        {
          yearLabel: "1970s–1980s",
          title: "Expert systems and “knowledge engineering”",
          teaser:
            "Edward Feigenbaum reframed applied AI as extracting textbook facts plus tacit heuristics from specialists—industrializing rule capture.",
          detail:
            "Diana Forsythe’s ethnographies of “engineering knowledge” later showed how expert systems rearranged authority inside labs and clinics.",
          readings: [
            {
              file: "EdwardFeigenbaum-KnowledgeEngineering.txt",
              shortTitle: "Edward Feigenbaum — Knowledge engineering",
              note: "Stanford HPP report on expert systems.",
            },
            {
              file: "DianaForsythe-EngineeringKnowledge.txt",
              shortTitle: "Diana Forsythe — Engineering knowledge",
              note: "STS perspective on expert systems in use.",
            },
          ],
          tags: ["symbolic-ai", "labor"],
        },
      ],
    },
    {
      id: "global-programs",
      label: "Cybernetic futures beyond the U.S. Cold War",
      range: "1950s–1990s",
      intro:
        "National development plans, computing ministries, and regional modernisms produced alternate cybernetic modernities. Course readings place Allende’s Chile, Soviet control sciences, Japanese industrial policy, and Chinese information histories in conversation with the Anglo-American canon.",
      events: [
        {
          yearLabel: "1970–1973",
          title: "Project Cybersyn and democratic planning",
          teaser:
            "Eden Medina reconstructs Stafford Beer’s cybernetic room in Chile—an icon of real-time economic visualization, entangled with politics.",
          detail:
            "Pair with Evgeny Morozov on planning machines to ask when feedback ideals become authoritarian dashboards.",
          readings: [
            {
              file: "EdenMedina-CyberneticRevolutionaries.txt",
              shortTitle: "Eden Medina — Cybernetic revolutionaries",
              note: "Chilean cybernetics under Popular Unity.",
            },
            {
              file: "EvgenyMorozov-ThePlanningMachine.txt",
              shortTitle: "Evgeny Morozov — The planning machine",
              note: "Contemporary essay on planning, data, and power.",
            },
          ],
          tags: ["global", "critique"],
        },
        {
          yearLabel: "1960s–1980s",
          title: "Soviet scientific programs on AI",
          teaser:
            "Olessia Kirtchik maps institutions and debates that paralleled Western AI while diverging in philosophy, funding, and mathematics.",
          detail:
            "Useful for decentering a single “AI race” timeline rooted solely in DARPA.",
          readings: [
            {
              file: "OlessiaKirtchik-TheSovietScientificProgrammeOnAI.txt",
              shortTitle: "Olessia Kirtchik — Soviet scientific programme on AI",
              note: "Transnational history of AI institutions.",
            },
          ],
          tags: ["global", "military"],
        },
        {
          yearLabel: "20th c. transnational",
          title: "Chinese cybernetics and information histories",
          teaser:
            "Dylan Levi King sketches intellectual itineraries that connect control theory, computing, and state-building outside Atlantic narratives.",
          detail:
            "Pairs historically with Uluğ Kuzuoğlu’s work on scripts and information ages—named in your syllabus context.",
          readings: [
            {
              file: "DylanLeviKing-ABriefHistoryOfChineseCybernetics.txt",
              shortTitle: "Dylan Levi King — Chinese cybernetics",
              note: "Regional intellectual history.",
            },
          ],
          tags: ["global"],
        },
        {
          yearLabel: "1970s–1990s",
          title: "Japan, “fifth generation,” and industrial imaginaries",
          teaser:
            "Readings on Japanese AI pioneers, JIPDEC reports, and “Japan Inc.” narratives show how national competitiveness reframed research agendas.",
          detail:
            "Hansun Hsiung’s historiography and policy documents help explain why “AI” traveled through trade fears as much as through journals.",
          readings: [
            {
              file: "HansunHsiung-JapanesePioneersOfAI.txt",
              shortTitle: "Hansun Hsiung — Japanese pioneers of AI",
              note: "Recovering non-Anglophone researchers.",
            },
            {
              file: "JIPDECReport.rtf",
              shortTitle: "JIPDEC report",
              note: "Primary policy/industry source in readings folder.",
            },
            {
              file: "AdamThierer-JapanInc.txt",
              shortTitle: "Adam Thierer — Japan Inc.",
              note: "American reception of Japanese industrial computing.",
            },
          ],
          tags: ["global", "military"],
        },
        {
          yearLabel: "Cold War popular culture",
          title: "“Computopia” and its discontents",
          teaser:
            "Teresa Morris reads utopian computing futures critically—useful for situating export visions of automated abundance.",
          detail:
            "Complements Medina and Morozov by focusing on cultural expectations, not only hardware.",
          readings: [
            {
              file: "TeresaMorris-BeyondComputopia.txt",
              shortTitle: "Teresa Morris — Beyond computopia",
              note: "Cultural history of techno-utopia.",
            },
          ],
          tags: ["global", "critique"],
        },
      ],
    },
    {
      id: "ml-and-data",
      label: "Pattern recognition, winters, and the prediction turn",
      range: "1970s–present",
      intro:
        "Chris Wiggins and Matthew Jones narrate how machine learning rebranded older statistical and military-intelligence practices. Symbolic AI’s winters opened space for data-heavy methods; later, deep learning’s victories on benchmarks redefined “AI” itself as scalable prediction—often at the cost of interpretability.",
      events: [
        {
          yearLabel: "1973",
          title: "Lighthill and the first AI winter",
          teaser:
            "A critical UK report questioned whether AI research had delivered on its promises—shaping funding and rhetoric for years.",
          detail:
            "Wiggins & Jones connect this skepticism to the later split between symbolic ambitions and statistical engineering.",
          readings: [
            {
              file: "Wiggins-MachinesLearning.txt",
              shortTitle: "Chris Wiggins — “Machines, learning”",
              note: "Course chapter (Wiggins-MachinesLearning) on winters, perceptrons, and funding.",
            },
          ],
          tags: ["data-ml", "symbolic-ai"],
        },
        {
          yearLabel: "1980s–2000s",
          title: "From pattern recognition to “common tasks”",
          teaser:
            "Military and industrial labs nurtured discriminative models; Bell Labs and IBM became key sites where prediction cultures flourished.",
          detail:
            "The Netflix Prize appears as a turning point where ensemble opacity became acceptable if the leaderboard metric moved.",
          readings: [
            {
              file: "Wiggins-MachinesLearning.txt",
              shortTitle: "Chris Wiggins — “Machines, learning”",
              note: "Philco/Ford, Bell Labs, Vapnik, Netflix Prize, ensembles.",
            },
          ],
          tags: ["data-ml", "military"],
        },
        {
          yearLabel: "2012–present",
          title: "Deep learning, Mechanical Turk, and hidden labor",
          teaser:
            "ImageNet’s crowdsourced labels made “ground truth” a commodity—linking breakthrough accuracy to distributed human microlabor.",
          detail:
            "Wiggins & Jones tie GPU economics and benchmark culture to a narrowing of what counts as success in AI.",
          readings: [
            {
              file: "Wiggins-MachinesLearning.txt",
              shortTitle: "Chris Wiggins — “Machines, learning”",
              note: "ImageNet, Mechanical Turk, GPUs, carbon costs.",
            },
          ],
          tags: ["data-ml", "labor", "critique"],
        },
        {
          yearLabel: "Contemporary",
          title: "“Enchanted determinism” and AI hype",
          teaser:
            "Alex Campolo analyzes how performative certainty sells probabilistic systems as destiny.",
          detail:
            "Pairs with Torres on acronyms that compress political futures into brandable technical objects.",
          readings: [
            {
              file: "AlexCampolo-EnchantedDeterminism.txt",
              shortTitle: "Alex Campolo — Enchanted determinism",
              note: "Sociology of AI promises.",
            },
            {
              file: "EmileTorres-TheAcronymBehindOurWildestAIDreams.txt",
              shortTitle: "Émile Torres — The acronym behind our wildest AI dreams",
              note: "Critical essay on AI futurism.",
            },
          ],
          tags: ["critique", "data-ml"],
        },
      ],
    },
    {
      id: "justice-and-planet",
      label: "Data relations, justice, and environments",
      range: "2010s–present",
      intro:
        "Kate Crawford, Ruha Benjamin, Nick Couldry, and Tega Brain refuse the fiction of a world exhaustively modeled as data. Their readings align AI history with colonial extraction, racial formation, and ecological limits—asking who pays for “intelligence at scale.”",
      events: [
        {
          yearLabel: "Contemporary",
          title: "Coloniality of data relations",
          teaser:
            "Couldry and Mejias theorize how datafication extends historical patterns of center/periphery extraction into digital infrastructures.",
          detail:
            "Useful for re-reading ARPA’s “closed world” through transnational data flows rather than only U.S. labs.",
          readings: [
            {
              file: "NickCouldry-TheColonialityOfDataRelations.txt",
              shortTitle: "Nick Couldry & Ulises Mejias — Data relations",
              note: "Coloniality of data relations; Stanford University Press, 2019.",
            },
          ],
          tags: ["critique", "global", "data-ml"],
        },
        {
          yearLabel: "Contemporary",
          title: "Race after technology",
          teaser:
            "Ruha Benjamin’s “New Jim Code” frame insists that purportedly “neutral” systems inherit and amplify racial hierarchies.",
          detail:
            "Connects Galtonian lineages to contemporary risk scores and interfaces.",
          readings: [
            {
              file: "RuhaBenjamin-RaceAfterTechnology.txt",
              shortTitle: "Ruha Benjamin — Race after technology",
              note: "Critical race theory of sociotechnical systems.",
            },
          ],
          tags: ["critique", "labor", "data-ml"],
        },
        {
          yearLabel: "Contemporary",
          title: "Atlas of AI: data and earth",
          teaser:
            "Kate Crawford maps mines, farms, warehouses, and grids that subtend models marketed as weightless cognition.",
          detail:
            "Pairs with Tega Brain’s insistence that “the environment is not a system”—a critique of totalizing cybernetic imaginaries.",
          readings: [
            {
              file: "KateCrawford-Data.txt",
              shortTitle: "Kate Crawford — Data",
              note: "Material politics of datasets.",
            },
            {
              file: "KateCrawford-Earth.txt",
              shortTitle: "Kate Crawford — Earth",
              note: "Ecological footprint of AI supply chains.",
            },
            {
              file: "TegaBrain-TheEnvironmentIsNotASystem.txt",
              shortTitle: "Tega Brain — The environment is not a system",
              note: "Ecological critique of systems thinking.",
            },
          ],
          tags: ["critique", "data-ml", "global"],
        },
      ],
    },
    {
      id: "other-voices",
      label: "Other voices in the readings folder",
      range: "various",
      intro:
        "Several assigned texts open additional arcs—gender and sexuality at the origins of computation, non-Western philosophy, and playful automata that unsettle clean breaks between mechanism and life.",
      events: [
        {
          yearLabel: "18th c. (context)",
          title: "Riskin’s defecating duck",
          teaser:
            "Jessica Riskin’s automaton essay troubles neat separations between imitation, digestion, and “real” intelligence.",
          readings: [
            {
              file: "JessicaRiskin-TheDefecatingDuck.rtf",
              shortTitle: "Jessica Riskin — The defecating duck",
              note: "Historian of science on Enlightenment automata.",
            },
          ],
          tags: ["critique", "symbolic-ai"],
        },
        {
          yearLabel: "Queer STS",
          title: "Gaboury on queer affects at the origins of computation",
          teaser:
            "Jacob Gaboury asks how desire and difference thread through technical communities too often narrated as purely rationalist.",
          readings: [
            {
              file: "JacobGaboury-QueerAffectsAtTheOriginsOfComputation.rtf",
              shortTitle: "Jacob Gaboury — Queer affects",
              note: "Queer theory meets computing history.",
            },
          ],
          tags: ["labor", "critique"],
        },
        {
          yearLabel: "Buddhist philosophy",
          title: "Heart Sūtra (Red Pine translation)",
          teaser:
            "A deliberate counterpoint in the syllabus: emptiness and non-attachment as foils to computational totalization narratives.",
          readings: [
            {
              file: "HeartSutra-RedPine.rtf",
              shortTitle: "Heart Sūtra — Red Pine translation",
              note: "Philosophical counter-reading.",
            },
          ],
          tags: ["critique"],
        },
      ],
    },
  ],
};
