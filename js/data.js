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
  title: "QuizNight",
  rounds: [
    {
      id: "tiebreaker",
      kind: "tiebreaker",
      number: null,
      title: "Tiebreaker",
      subtitle: "Welke vogel is dit? Negen vogels, drie keer een addertje onder het gras.",
      questions: [
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Huismus",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Huismus%2C_man.jpg/330px-Huismus%2C_man.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Merel",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Solsort.jpg/330px-Solsort.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- zelfs ervaren vogelaars twijfelen hier)",
          options: null,
          answer: "Kleine Karekiet",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Acrocephalus_scirpaceus_Vlaskop_cropped.jpg/330px-Acrocephalus_scirpaceus_Vlaskop_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Koolmees",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Parus_major_m.jpg/330px-Parus_major_m.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Ekster",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%D0%B0_%28Pica_pica%29%2C_%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4.jpg/330px-%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%D0%B0_%28Pica_pica%29%2C_%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- dit is de klassieke 'onmogelijk te onderscheiden van zijn neefje' vogel)",
          options: null,
          answer: "Fitis",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Willow_warbler_UK09.JPG/330px-Willow_warbler_UK09.JPG?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Roodborst",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Erithacus_rubecula%2C_Roodborstje.jpg/330px-Erithacus_rubecula%2C_Roodborstje.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Knobbelzwaan",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Cygnus_olor_2_%28Marek_Szczepanek%29.jpg/330px-Cygnus_olor_2_%28Marek_Szczepanek%29.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit? (lastig -- berucht bij vogelaars als bijna onmogelijk op foto te determineren)",
          options: null,
          answer: "Pontische Meeuw",
          points: 3,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Larus_cachinnans_3_%28Marek_Szczepanek%29.jpg/330px-Larus_cachinnans_3_%28Marek_Szczepanek%29.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
      ],
    },
    {
      id: "round-1",
      kind: "round",
      number: 1,
      title: "Ronde 1",
      subtitle: "",
      questions: [],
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
