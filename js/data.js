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
          answer: "Italië (Milaan-Cortina)",
          points: 1,
          image: null,
        },
        {
          question: "Dit jaar (2026) ging het WK voetbal naar Canada, Mexico en de Verenigde Staten. Welke drie landen organiseren samen het WK voetbal van 2030?",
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
          question: "Welk bedrijf haalde in november 2026 met ongeveer 81 miljard dollar de grootste beursgang (IPO) ooit op, en stootte daarmee SpaceX van de troon?",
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
          question: "Welke Britse royal werd in 2025 gestript van zijn titels (waaronder prins en Hertog van York) na duidelijke connecties met Jeffrey Epstein?",
          options: null,
          answer: "Prins Andrew (nu Andrew Mountbatten-Windsor)",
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
          answer: "10,5 jaar (10 jaar en 6 maanden)",
          points: 1,
          image: null,
        },
      ],
    },
    {
      id: "round-2",
      kind: "round",
      number: 2,
      title: "Ronde 2",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-3",
      kind: "round",
      number: 3,
      title: "Ronde 3",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-4",
      kind: "round",
      number: 4,
      title: "Ronde 4",
      subtitle: "",
      questions: [],
    },
    {
      id: "round-5",
      kind: "round",
      number: 5,
      title: "Ronde 5",
      subtitle: "",
      questions: [],
    },
  ],
};
