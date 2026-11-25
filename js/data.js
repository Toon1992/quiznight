/**
 * QuizNight data model.
 *
 * Structure:
 *   QUIZ.rounds is an ordered array -- the PLAY ORDER.
 *   Tiebreaker plays first, then round 1..5.
 *
 * Each round:
 *   {
 *     id: string            unique slug, used in URLs/exports
 *     kind: "tiebreaker" | "round"
 *     number: number|null   display number (null for tiebreaker)
 *     title: string          shown on the round intro screen
 *     subtitle: string       short teaser line under the title
 *     questions: Question[]
 *   }
 *
 * Each Question:
 *   {
 *     question: string
 *     options: string[]|null   multiple-choice options, or null for open answer
 *     answer: string           the correct answer (must match one of options if options is set)
 *     points: number
 *     image: string|null       optional image URL/path shown with the question
 *   }
 *
 * Fill in real questions round by round -- this file is intentionally the
 * only place that holds quiz content, so it can be edited or JSON-exported
 * independently of the app logic in app.js.
 */

const QUIZ = {
  title: "De grote 'De True' quiz",
  rounds: [
    {
      id: "tiebreaker",
      kind: "tiebreaker",
      number: null,
      title: "Tiebreaker",
      subtitle: "",
      questions: [
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Flamingo",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lightmatter_flamingo.jpg/960px-Lightmatter_flamingo.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/960px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kleine Karekiet",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Acrocephalus_scirpaceus_Vlaskop_cropped.jpg/960px-Acrocephalus_scirpaceus_Vlaskop_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Pinguïn",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg/960px-Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Rooster_portrait2.jpg/960px-Rooster_portrait2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Fitis",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Willow_warbler_UK09.JPG/960px-Willow_warbler_UK09.JPG?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Duif",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Wood.pigeon.2.arp.750pix.jpg/960px-Wood.pigeon.2.arp.750pix.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Struisvogel",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Ostriches_cape_point_cropped.jpg/960px-Ostriches_cape_point_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Korhoen",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/016_Wild_Black_Grouse_Riederalp_Switzerland_Photo_by_Giles_Laurent.jpg/960px-016_Wild_Black_Grouse_Riederalp_Switzerland_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        },
      ],
    },
    {
      id: "round-1",
      kind: "round",
      number: 1,
      title: "Hoe goed ken je dit jaar?",
      subtitle: "Actualiteit 2026",
      questions: [
        {
          question: "In welk land vonden begin 2026 de Olympische Winterspelen plaats?",
          options: null,
          answer: "Italië",
          points: 1,
          image: null,
        },
        {
          question: "Dit jaar, 2026, ging het WK voetbal naar Canada, Mexico en de Verenigde Staten. Welke drie landen organiseren samen het WK voetbal van 2030?",
          options: null,
          answer: "Spanje, Portugal en Marokko",
          points: 1,
          image: null,
        },
        {
          question: "Welke acteur werd deze maand aangekondigd als de nieuwe James Bond?",
          options: null,
          answer: "Robert Pattinson",
          points: 1,
          image: null,
        },
        {
          question: "Welk bedrijf haalde in november 2026 met ongeveer 81 miljard dollar de grootste beursgang ooit op, en stootte daarmee SpaceX van de troon?",
          options: null,
          answer: "Anthropic",
          points: 1,
          image: null,
        },
        {
          question: "Welk langverwacht gamevervolg kwam op 19 november 2026 uit, dertien jaar na zijn voorganger?",
          options: null,
          answer: "Grand Theft Auto VI",
          points: 1,
          image: null,
        },
        {
          question: "Welke Britse royal werd in 2025 gestript van al zijn titels, waaronder prins en Hertog van York, na duidelijke connecties met Jeffrey Epstein?",
          options: null,
          answer: "Andrew Mountbatten-Windsor",
          points: 1,
          image: null,
        },
        {
          question: "Trump liet eerder al de Golf van Mexico omdopen tot 'Golf van Amerika', en het Ontariomeer tot 'Amerikameer'. Welke oceaan wilde hij dit jaar ook een nieuwe naam geven, tot Google-CEO Sundar Pichai hem tegenhield?",
          options: null,
          answer: "Atlantische Oceaan",
          points: 1,
          image: null,
        },
        {
          question: "Welke film is dit jaar in première gegaan, die speciaal in IMAX is opgenomen en die voor veel controverse zorgde omwille van het niet strikt historisch correct zijn?",
          options: null,
          answer: "The Odyssey",
          points: 1,
          image: null,
        },
        {
          question: "Welke Belgische zangeres stond deze maand opnieuw op nummer 1 in de MNM1000 met het nummer 'Atlas'?",
          options: null,
          answer: "Pommelien Thijs",
          points: 1,
          image: null,
        },
        {
          question: "Tot hoeveel jaar cel werd de Britse komiek Russell Brand deze maand veroordeeld voor verkrachting en aanranding?",
          options: null,
          answer: "10 jaar en 6 maanden",
          points: 1,
          image: null,
        },
      ],
    },
    {
      id: "round-2",
      kind: "round",
      number: 2,
      title: "AI? Je bedoelt Si zeker?",
      subtitle: "De AI-ronde",
      questions: [
        {
          question: "Welke van deze vier is GEEN AI-agent?",
          options: ["Astra", "Sonnet", "Fable", "Pixel"],
          answer: "Pixel",
          points: 1,
          image: null,
        },
        {
          question:
            "Verbind elk AI-bedrijf, genummerd 1 tot 4, met het juiste logo, gelabeld A tot D. 1. OpenAI, 2. Anthropic, 3. Alphabet, 4. Meta AI",
          options: ["1. OpenAI", "2. Anthropic", "3. Alphabet", "4. Meta AI"],
          matchImages: [
            {
              label: "A",
              url: "https://commons.wikimedia.org/wiki/Special:FilePath/Claude%20AI%20symbol.svg",
            },
            {
              label: "B",
              url: "https://commons.wikimedia.org/wiki/Special:FilePath/Meta%20AI%20logo.png",
            },
            {
              label: "C",
              url: "https://commons.wikimedia.org/wiki/Special:FilePath/OpenAI_logo_2025_%28symbol%29.svg",
            },
            {
              label: "D",
              url: "https://commons.wikimedia.org/wiki/Special:FilePath/Google-gemini-icon.svg",
            },
          ],
          answer: "1-C, 2-A, 3-D, 4-B",
          points: 1,
          image: null,
        },
        {
          question: "Waar staat Si -- de naam van deze ronde -- voor?",
          options: null,
          answer: "Super Intelligentie / Super Intelligence",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk LLM uit China zorgde begin 2025 voor de eerste grote beurscrash in de AI-sector, goed voor zo'n 600 miljard dollar verlies aan beurswaarde bij Nvidia op één dag?",
          options: null,
          answer: "DeepSeek R1",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke CEO moest in november 2026 aftreden nadat bleek dat hij een relatie had met een vermoedelijke Chinese spion?",
          options: null,
          answer: "Jensen Huang, CEO van Nvidia",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk Frans AI-bedrijf is het bekendste Europese alternatief voor de Amerikaanse en Chinese taalmodellen?",
          options: null,
          answer: "Mistral AI",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke chatbot bereikte in 2022 als eerste 1 miljoen gebruikers in slechts 5 dagen tijd?",
          options: null,
          answer: "ChatGPT",
          points: 1,
          image: null,
        },
        {
          question:
            "Wat was de AI-blunder van Google die wereldwijd voor controverse zorgde en waardoor de beeldgenerator van Gemini tijdelijk offline werd gehaald?",
          options: null,
          answer:
            "De beeldgenerator toonde zwarte en Aziatische mensen in nazi-uniformen bij historische prompts",
          points: 1,
          image: null,
        },
        {
          question:
            "Hoe noemt men het fenomeen waarbij een AI-chatbot overtuigend klinkende, maar volledig verzonnen informatie geeft?",
          options: null,
          answer: "Hallucineren / een hallucinatie",
          points: 1,
          image: null,
        },
        {
          question:
            "Hoe heet het krachtige, nog beperkt beschikbare Anthropic AI-model dat in maart 2026 uitlekte en dat speciaal gemaakt is om softwarekwetsbaarheden op te sporen, ingezet via 'Project Glasswing'?",
          options: null,
          answer: "Claude Mythos",
          points: 1,
          image: null,
        },
      ],
    },
    {
      id: "round-3",
      kind: "round",
      number: 3,
      title: "Watteuh??",
      subtitle:
        "Woordslinger algemene kennis -- elk volgend antwoord bestaat uit dezelfde letters als het vorige antwoord, plus of min 1 letter",
      questions: [
        {
          question:
            "Welke Belgische stripreeks volgt een jongen die opgevoed werd door Vikingen maar een buitenaardse afkomst heeft?",
          options: null,
          answer: "Thorgal -- 7 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk ouderwets/literair woord betekent 'vrouw die tegen betaling seks heeft'?",
          options: null,
          answer: "Harlot -- 6 letters",
          points: 1,
          image: null,
        },
        {
          question: "Hoe wordt het heiligste geschrift van het jodendom genoemd?",
          options: null,
          answer: "Thora -- 5 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk woord betekent 'plechtige belofte of eed', zoals afgelegd door een getuige in de rechtbank?",
          options: null,
          answer: "Oath -- 4 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Wat is het centrale begrip in het taoïsme, dat de natuurlijke orde/weg van het universum voorstelt?",
          options: null,
          answer: "Tao -- 3 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk Mexicaans gerecht bestaat uit een opgevouwen tortilla gevuld met vlees, groenten en saus?",
          options: null,
          answer: "Taco -- 4 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke Spaanse/Portugese term voor 'kust' duikt op in plaatsnamen zoals Costa del Sol en Costa Rica?",
          options: null,
          answer: "Costa -- 5 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke Cubaanse revolutionair en latere dictator leidde zijn land van 1959 tot 2008?",
          options: null,
          answer: "Fidel Castro -- 6 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Hoe noem je een onderzetter voor je glas, of een attractie met wagentjes op rails in een pretpark?",
          options: null,
          answer: "Coaster -- 7 letters",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke Griekse filosoof uit Athene is bekend van de uitspraak 'Ik weet dat ik niets weet'?",
          options: null,
          answer: "Socrates -- 8 letters",
          points: 1,
          image: null,
        },
      ],
    },
    {
      id: "round-4",
      kind: "round",
      number: 4,
      title: "Wie zei dat?",
      subtitle: "Luister naar het geluidsfragment en raad de film.",
      questions: [
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "The Exorcist",
          points: 1,
          image: null,
          audio: "audio/exorcist.wav",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Taxi Driver",
          points: 1,
          image: null,
          audio: "audio/taxidriver.wav",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "No Country for Old Men",
          points: 1,
          image: null,
          audio: "audio/nocountry.mp3",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Django Unchained",
          points: 1,
          image: null,
          audio: "audio/django.mp3",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "The Wizard of Oz",
          points: 1,
          image: null,
          audio: "audio/wizardofoz.wav",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Dead Poets Society",
          points: 1,
          image: null,
          audio: "audio/deadpoets.mp3",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Gone with the Wind",
          points: 1,
          image: null,
          audio: "audio/gonewiththewind.wav",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Silence of the Lambs",
          points: 1,
          image: null,
          audio: "audio/silenceofthelambs.wav",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "Se7en",
          points: 1,
          image: null,
          audio: "audio/seven.mp3",
        },
        {
          question: "Uit welke film komt dit geluidsfragment?",
          options: null,
          answer: "The Princess Bride",
          points: 1,
          image: null,
          audio: "audio/princessbride.wav",
        },
      ],
    },
    {
      id: "round-5",
      kind: "round",
      number: 5,
      title: "We Didn't Start the Fire",
      subtitle: "Van de jaren '50 tot de jaren '20 -- twee vragen per decennium.",
      questions: [
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '50",
          options: null,
          answer: "Rock Around the Clock -- Bill Haley & His Comets",
          points: 1,
          image: null,
          audio: "audio/decades/50s.m4a",
          autoplay: true,
        },
        {
          question:
            "In 1953 overleed de Sovjetleider die de Sovjet-Unie decennialang met harde hand had geregeerd. Wie was dit?",
          options: ["Jozef Stalin", "Vladimir Lenin", "Nikita Chroesjtsjov", "Leonid Brezjnev"],
          answer: "Jozef Stalin",
          points: 1,
          image: null,
        },
        {
          question:
            "Welk West-Duits voetbalelftal verraste in 1954 de wereld door tegen alle verwachtingen in wereldkampioen te worden, een moment dat bekend staat als 'Das Wunder von Bern'?",
          options: ["West-Duitsland", "Hongarije", "Brazilië", "Uruguay"],
          answer: "West-Duitsland",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '60",
          options: null,
          answer: "I Want to Hold Your Hand -- The Beatles",
          points: 1,
          image: null,
          audio: "audio/decades/60s.m4a",
          autoplay: true,
        },
        {
          question:
            "In oktober 1962 stonden de VS en de Sovjet-Unie op de rand van een kernoorlog door de plaatsing van Sovjetraketten op een Caribisch eiland. Welk eiland?",
          options: ["Cuba", "Jamaica", "Puerto Rico", "Haïti"],
          answer: "Cuba",
          points: 1,
          image: null,
        },
        {
          question:
            "Op welk legendarisch festival in de staat New York trad in augustus 1969 onder meer Jimi Hendrix op voor een half miljoen bezoekers?",
          options: [
            "Woodstock",
            "Monterey Pop Festival",
            "Isle of Wight Festival",
            "Altamont Free Concert",
          ],
          answer: "Woodstock",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '70",
          options: null,
          answer: "Stayin' Alive -- Bee Gees",
          points: 1,
          image: null,
          audio: "audio/decades/70s.m4a",
          autoplay: true,
        },
        {
          question:
            "Welke film van Steven Spielberg uit 1975, over een gigantische haai, wordt vaak gezien als de eerste echte Hollywood-blockbuster?",
          options: ["Jaws", "Close Encounters of the Third Kind", "E.T.", "Duel"],
          answer: "Jaws",
          points: 1,
          image: null,
        },
        {
          question:
            "Wie werd in 1979 de eerste vrouwelijke premier van het Verenigd Koninkrijk?",
          options: ["Margaret Thatcher", "Golda Meir", "Indira Gandhi", "Angela Merkel"],
          answer: "Margaret Thatcher",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '80",
          options: null,
          answer: "Billie Jean -- Michael Jackson",
          points: 1,
          image: null,
          audio: "audio/decades/80s.m4a",
          autoplay: true,
        },
        {
          question:
            "Tijdens het WK voetbal van 1986 in Mexico scoorde Diego Maradona een van de beroemdste doelpunten ooit, na zowat het hele veld afgelegd te hebben. Tegen welk land was dat?",
          options: ["Engeland", "Duitsland", "Brazilië", "Italië"],
          answer: "Engeland",
          points: 1,
          image: null,
        },
        {
          question:
            "In 1986 explodeerde kort na de lancering een Amerikaanse spaceshuttle, met het verlies van alle zeven bemanningsleden. Hoe heette deze shuttle?",
          options: ["Challenger", "Columbia", "Discovery", "Atlantis"],
          answer: "Challenger",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '90",
          options: null,
          answer: "I Will Always Love You -- Whitney Houston",
          points: 1,
          image: null,
          audio: "audio/decades/90s.m4a",
          autoplay: true,
        },
        {
          question:
            "In 1991 maakte een Britse wetenschapper het World Wide Web publiek toegankelijk. Wie was deze uitvinder?",
          options: ["Tim Berners-Lee", "Vint Cerf", "Marc Andreessen", "Bill Gates"],
          answer: "Tim Berners-Lee",
          points: 1,
          image: null,
        },
        {
          question: "Welke Amerikaanse grunge-zanger van Nirvana overleed in 1994?",
          options: ["Kurt Cobain", "Chris Cornell", "Scott Weiland", "Layne Staley"],
          answer: "Kurt Cobain",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '00",
          options: null,
          answer: "Crazy in Love -- Beyoncé",
          points: 1,
          image: null,
          audio: "audio/decades/00s.m4a",
          autoplay: true,
        },
        {
          question:
            "Welke Amerikaanse president startte in 2003 de invasie van Irak, op zoek naar massavernietigingswapens die nooit gevonden werden?",
          options: ["George W. Bush", "Bill Clinton", "Barack Obama", "George H.W. Bush"],
          answer: "George W. Bush",
          points: 1,
          image: null,
        },
        {
          question:
            "Tijdens de Olympische Spelen van 2008 in Peking won welke Amerikaanse zwemmer een record van acht gouden medailles op één editie?",
          options: ["Michael Phelps", "Mark Spitz", "Ryan Lochte", "Ian Thorpe"],
          answer: "Michael Phelps",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '10",
          options: null,
          answer: "Uptown Funk -- Mark Ronson ft. Bruno Mars",
          points: 1,
          image: null,
          audio: "audio/decades/10s.m4a",
          autoplay: true,
        },
        {
          question:
            "In 2010 ontstond in Tunesië een golf van opstanden tegen autoritaire regimes die zich over de hele Arabische regio verspreidde. Hoe wordt deze periode genoemd?",
          options: [
            "De Arabische Lente",
            "De Jasmijnrevolutie",
            "De Perzische Opstand",
            "De Koude Herfst",
          ],
          answer: "De Arabische Lente",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke Zuid-Koreaanse film won in 2020 als eerste niet-Engelstalige film de Oscar voor Beste Film?",
          options: ["Parasite", "Oldboy", "Train to Busan", "The Handmaiden"],
          answer: "Parasite",
          points: 1,
          image: null,
        },
        {
          question: "Welke nummer 1-hit was dit, en van welke artiest?",
          decadeLabel: "Jaren '20",
          options: null,
          answer: "Blinding Lights -- The Weeknd",
          points: 1,
          image: null,
          audio: "audio/decades/20s.m4a",
          autoplay: true,
        },
        {
          question: "Wie werd in januari 2021 beëdigd als 46e president van de Verenigde Staten?",
          options: ["Joe Biden", "Donald Trump", "Kamala Harris", "Mike Pence"],
          answer: "Joe Biden",
          points: 1,
          image: null,
        },
        {
          question:
            "Welke Amerikaanse popzangeres brak in 2023-2024 record na record met haar 'The Eras Tour', de best verkopende concerttour ooit?",
          options: ["Taylor Swift", "Beyoncé", "Adele", "Ariana Grande"],
          answer: "Taylor Swift",
          points: 1,
          image: null,
        },
      ],
    },
  ],
};
