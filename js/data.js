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
      subtitle: "Eén vraag. Geen herkansing. Dichtst bij het juiste antwoord wint.",
      questions: [],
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
