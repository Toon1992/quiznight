/**
 * QuizNight data loader.
 *
 * All real quiz content now lives in data.json (project root, next to this
 * js/ folder) -- NOT in this file. Edit data.json directly to change, add
 * or remove rounds and questions; this script just loads it into the QUIZ
 * object the rest of the app expects.
 *
 * Schema (see data.json for the live example):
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
 *     audio: string|null       optional audio clip path (round 4 style questions)
 *     hostNote: string         optional text only the quizmaster sees -- never shown
 *                              to players in the app, but printed by print.html's
 *                              PDF export so the host has extra context on paper.
 *   }
 *
 * This loads data.json with a SYNCHRONOUS same-origin request on purpose:
 * everything else in app.js runs top-level code (deep-link handling, etc.)
 * that assumes QUIZ is already fully populated the moment data.js finishes
 * executing, exactly like the old inline object literal was. This only
 * works when the app is served over a real http(s) web server (as it
 * always has been here, e.g. http://100.67.71.113:8080) -- opening
 * index.html directly as a file:// URL cannot fetch data.json this way.
 */
const QUIZ = (function loadQuizData() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "data.json", false);
  xhr.send(null);
  if (xhr.status !== 200) {
    throw new Error(
      "Kon data.json niet laden (HTTP " + xhr.status + "). Wordt de app via een webserver geserveerd?"
    );
  }
  return JSON.parse(xhr.responseText);
})();
