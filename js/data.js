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
          answer: "Flamingo",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Lightmatter_flamingo.jpg/330px-Lightmatter_flamingo.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/330px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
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
          answer: "Pinguïn",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg/330px-Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Kip",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Male_and_female_chicken_sitting_together.jpg/330px-Male_and_female_chicken_sitting_together.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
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
          answer: "Duif",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Wood.pigeon.2.arp.750pix.jpg/330px-Wood.pigeon.2.arp.750pix.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        },
        {
          question: "Welke vogel is dit?",
          options: null,
          answer: "Struisvogel",
          points: 1,
          image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Ostriches_cape_point_cropped.jpg/330px-Ostriches_cape_point_cropped.jpg?utm_source=nl.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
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
