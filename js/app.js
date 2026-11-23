/**
 * QuizNight app logic.
 *
 * Flow (fixed play order, see data.js):
 *   start -> for each round: round-intro -> question(s) -> review -> next round -> ... -> end
 */

const state = {
  roundIndex: 0,
  questionIndex: 0,
  reviewIndex: 0,
};

const screens = {};
document.querySelectorAll(".screen").forEach((el) => {
  screens[el.dataset.screen] = el;
});

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
  // restart entrance animation on the newly shown card(s)
  screens[name].querySelectorAll(".entrance").forEach((el) => {
    el.style.animation = "none";
    // eslint-disable-next-line no-unused-expressions
    el.offsetHeight; // force reflow
    el.style.animation = "";
  });
}

function currentRound() {
  return QUIZ.rounds[state.roundIndex];
}

function currentQuestion() {
  return currentRound().questions[state.questionIndex];
}

function roundLabel(round) {
  if (round.kind === "tiebreaker") return "Tiebreaker";
  return `Ronde ${round.number}`;
}

/* ---------- round intro ---------- */

function renderRoundIntro() {
  const round = currentRound();
  document.getElementById("round-kicker").textContent = roundLabel(round);
  const titleEl = document.getElementById("round-title");
  titleEl.textContent = round.title || "";
  titleEl.classList.toggle("hidden", !round.title);
  document.getElementById("round-subtitle").textContent = round.subtitle || "";
  showScreen("round-intro");
}

/* ---------- question ---------- */

function renderQuestion() {
  const round = currentRound();
  const question = currentQuestion();

  document.getElementById("question-round-label").textContent = roundLabel(round);
  document.getElementById("question-progress").textContent =
    `Vraag ${state.questionIndex + 1}/${round.questions.length}`;
  document.getElementById("question-points").textContent =
    round.kind === "tiebreaker" || !question.points
      ? ""
      : `${question.points} ${question.points === 1 ? "punt" : "punten"}`;
  document.getElementById("question-text").textContent = question.question;

  const img = document.getElementById("question-image");
  if (question.image) {
    img.src = question.image;
    img.classList.remove("hidden");
  } else {
    img.classList.add("hidden");
    img.removeAttribute("src");
  }

  const optionsEl = document.getElementById("question-options");
  optionsEl.innerHTML = "";
  if (question.options && question.options.length) {
    question.options.forEach((opt) => {
      const div = document.createElement("div");
      div.className = "option";
      div.textContent = opt;
      div.dataset.value = opt;
      optionsEl.appendChild(div);
    });
  }

  const matchImagesEl = document.getElementById("question-match-images");
  matchImagesEl.innerHTML = "";
  if (question.matchImages && question.matchImages.length) {
    matchImagesEl.classList.remove("hidden");
    question.matchImages.forEach((item) => {
      const card = document.createElement("div");
      card.className = "match-image-card";
      const label = document.createElement("span");
      label.className = "match-image-label";
      label.textContent = item.label;
      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.label;
      card.appendChild(label);
      card.appendChild(img);
      matchImagesEl.appendChild(card);
    });
  } else {
    matchImagesEl.classList.add("hidden");
  }

  showScreen("question");
}

function nextQuestion() {
  const round = currentRound();
  if (state.questionIndex < round.questions.length - 1) {
    state.questionIndex += 1;
    renderQuestion();
  } else if (round.kind === "tiebreaker") {
    // exception: the tiebreaker has no review page -- straight to the next round
    nextRound();
  } else {
    renderRoundEnd();
  }
}

function previousQuestion() {
  if (state.questionIndex > 0) {
    state.questionIndex -= 1;
    renderQuestion();
  } else {
    // already at the round's first question -- step back to its intro screen
    renderRoundIntro();
  }
}

/* ---------- round end (shown after the last question, before the answers) ---------- */

const ROUND_END_SECONDS = 10;
const ROUND_END_RING_CIRCUMFERENCE = 2 * Math.PI * 52;
let roundEndTimer = null;

function renderRoundEnd() {
  const round = currentRound();
  document.getElementById("round-end-kicker").textContent = roundLabel(round);

  const grid = document.getElementById("round-end-jump-grid");
  grid.innerHTML = "";
  round.questions.forEach((question, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost jump-btn";
    btn.textContent = `Vraag ${index + 1}`;
    btn.addEventListener("click", () => jumpToQuestion(index));
    grid.appendChild(btn);
  });

  showScreen("round-end");
  startRoundEndCountdown();
}

function jumpToQuestion(index) {
  state.questionIndex = index;
  renderQuestion();
}

function startRoundEndCountdown() {
  const numberEl = document.getElementById("countdown-number");
  const ringEl = document.getElementById("countdown-ring-fg");
  const continueBtn = document.getElementById("btn-round-end-continue");

  if (roundEndTimer) {
    clearInterval(roundEndTimer);
    roundEndTimer = null;
  }

  continueBtn.disabled = true;
  numberEl.textContent = String(ROUND_END_SECONDS);

  // reset the ring to "full" with no transition, then kick off the drain animation
  ringEl.style.transition = "none";
  ringEl.style.strokeDashoffset = "0";
  // eslint-disable-next-line no-unused-expressions
  ringEl.getBoundingClientRect(); // force reflow so the reset above actually applies
  ringEl.style.transition = `stroke-dashoffset ${ROUND_END_SECONDS}s linear`;
  ringEl.style.strokeDashoffset = String(ROUND_END_RING_CIRCUMFERENCE);

  let remaining = ROUND_END_SECONDS;
  roundEndTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      numberEl.textContent = "0";
      clearInterval(roundEndTimer);
      roundEndTimer = null;
      continueBtn.disabled = false;
    } else {
      numberEl.textContent = String(remaining);
    }
  }, 1000);
}

function continueFromRoundEnd() {
  const continueBtn = document.getElementById("btn-round-end-continue");
  if (continueBtn.disabled) return;
  if (roundEndTimer) {
    clearInterval(roundEndTimer);
    roundEndTimer = null;
  }
  renderReview();
}

/* ---------- review (per-question walkthrough with the answer shown) ---------- */

function renderReview() {
  const round = currentRound();
  if (!round.questions.length) {
    nextRound();
    return;
  }
  state.reviewIndex = 0;
  renderReviewQuestion();
}

function renderReviewQuestion() {
  const round = currentRound();
  const question = round.questions[state.reviewIndex];

  document.getElementById("review-round-label").textContent = roundLabel(round);
  document.getElementById("review-progress").textContent =
    `Antwoord ${state.reviewIndex + 1}/${round.questions.length}`;
  document.getElementById("review-question-text").textContent = question.question;

  const img = document.getElementById("review-image");
  if (question.image) {
    img.src = question.image;
    img.classList.remove("hidden");
  } else {
    img.classList.add("hidden");
    img.removeAttribute("src");
  }

  document.getElementById("review-answer-text").textContent = question.answer || "";

  const reviewMatchImagesEl = document.getElementById("review-match-images");
  reviewMatchImagesEl.innerHTML = "";
  if (question.matchImages && question.matchImages.length) {
    reviewMatchImagesEl.classList.remove("hidden");
    question.matchImages.forEach((item) => {
      const card = document.createElement("div");
      card.className = "match-image-card";
      const label = document.createElement("span");
      label.className = "match-image-label";
      label.textContent = item.label;
      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.label;
      card.appendChild(label);
      card.appendChild(img);
      reviewMatchImagesEl.appendChild(card);
    });
  } else {
    reviewMatchImagesEl.classList.add("hidden");
  }

  const isLast = state.reviewIndex === round.questions.length - 1;
  document.getElementById("btn-review-next").textContent = isLast ? "Volgende ronde" : "Volgende";

  showScreen("review");
}

function reviewNext() {
  const round = currentRound();
  if (state.reviewIndex < round.questions.length - 1) {
    state.reviewIndex += 1;
    renderReviewQuestion();
  } else {
    nextRound();
  }
}

function nextRound() {
  if (state.roundIndex < QUIZ.rounds.length - 1) {
    state.roundIndex += 1;
    state.questionIndex = 0;
    renderRoundIntro();
  } else {
    showScreen("end");
  }
}

/* ---------- round start ---------- */

function startRound() {
  state.questionIndex = 0;
  const round = currentRound();
  if (!round.questions.length) {
    // No questions entered yet for this round -- skip ahead
    if (round.kind === "tiebreaker") {
      nextRound();
    } else {
      renderReview();
    }
    return;
  }
  renderQuestion();
}

/* ---------- global start / restart ---------- */

function startQuiz() {
  state.roundIndex = 0;
  state.questionIndex = 0;
  document.getElementById("quiz-title").textContent = QUIZ.title;
  renderRoundIntro();
}

function restartQuiz() {
  startQuiz();
}

/* ---------- URL shortcuts: jump straight to a round ----------
 * Works via ?round=<id|number> or #<id|number>, e.g.:
 *   ?round=2          -> round 2
 *   ?round=round-2     -> round 2 (id)
 *   ?round=tiebreaker  -> the tiebreaker
 * Also powers the quick-jump buttons on the start screen, and updates the
 * URL on use so the current round can be bookmarked/shared/refreshed into.
 */

function jumpToRound(index) {
  if (index < 0 || index >= QUIZ.rounds.length) return;
  state.roundIndex = index;
  state.questionIndex = 0;
  document.getElementById("quiz-title").textContent = QUIZ.title;
  const round = QUIZ.rounds[index];
  const url = new URL(location.href);
  url.search = `?round=${round.id}`;
  url.hash = "";
  history.replaceState(null, "", url);
  renderRoundIntro();
}

function renderStartShortcuts() {
  const wrap = document.getElementById("start-round-shortcuts");
  wrap.innerHTML = "";
  QUIZ.rounds.forEach((round, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost jump-btn";
    btn.textContent = roundLabel(round);
    btn.addEventListener("click", () => jumpToRound(index));
    wrap.appendChild(btn);
  });
}

function findRoundIndexFromUrl() {
  const params = new URLSearchParams(location.search);
  let value = params.get("round");
  if (!value && location.hash) value = location.hash.slice(1);
  if (!value) return -1;
  value = value.trim().toLowerCase();
  return QUIZ.rounds.findIndex((round) => {
    const id = round.id.toLowerCase();
    if (id === value || id === `round-${value}`) return true;
    if (round.number != null && String(round.number) === value) return true;
    if (round.kind === "tiebreaker" && (value === "tiebreaker" || value === "tie")) return true;
    return false;
  });
}

renderStartShortcuts();
const deepLinkRoundIndex = findRoundIndexFromUrl();
if (deepLinkRoundIndex >= 0) {
  jumpToRound(deepLinkRoundIndex);
}

/* ---------- wiring ---------- */

document.getElementById("btn-start").addEventListener("click", startQuiz);
document.getElementById("btn-round-start").addEventListener("click", startRound);
document.getElementById("btn-next-question").addEventListener("click", nextQuestion);
document.getElementById("btn-round-end-continue").addEventListener("click", continueFromRoundEnd);
document.getElementById("btn-review-next").addEventListener("click", reviewNext);
document.getElementById("btn-restart").addEventListener("click", restartQuiz);

/* Enter/Space trigger the active screen's primary action -- handy for live play. */
const primaryActionByScreen = {
  start: startQuiz,
  "round-intro": startRound,
  question: nextQuestion,
  "round-end": continueFromRoundEnd,
  review: reviewNext,
  end: restartQuiz,
};

document.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    // Backspace can trigger browser back-navigation -- always prevent that here.
    event.preventDefault();
    const activeScreen = document.querySelector(".screen.active");
    if (activeScreen && activeScreen.dataset.screen === "question") {
      previousQuestion();
    }
    return;
  }

  if (event.key !== "Enter" && event.key !== " " && event.code !== "Space") return;
  // don't hijack space/enter while a button genuinely has focus (native activation already fires)
  if (document.activeElement && document.activeElement.tagName === "BUTTON") return;

  const activeScreen = document.querySelector(".screen.active");
  if (!activeScreen) return;
  const action = primaryActionByScreen[activeScreen.dataset.screen];
  if (!action) return;

  event.preventDefault();
  action();
});
