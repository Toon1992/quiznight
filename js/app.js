/**
 * QuizNight app logic.
 *
 * Flow (fixed play order, see data.js):
 *   start -> for each round: round-intro -> question(s) -> review -> next round -> ... -> end
 */

const state = {
  roundIndex: 0,
  questionIndex: 0,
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
  document.getElementById("round-title").textContent = round.title;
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
    question.points ? `${question.points} ${question.points === 1 ? "punt" : "punten"}` : "";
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

  document.getElementById("answer-reveal").classList.add("hidden");
  document.getElementById("answer-text").textContent = question.answer || "";
  document.getElementById("btn-reveal").disabled = false;

  showScreen("question");
}

function revealAnswer() {
  const question = currentQuestion();
  document.getElementById("answer-reveal").classList.remove("hidden");
  document.querySelectorAll("#question-options .option").forEach((el) => {
    if (el.dataset.value === question.answer) el.classList.add("is-correct");
  });
}

function nextQuestion() {
  const round = currentRound();
  if (state.questionIndex < round.questions.length - 1) {
    state.questionIndex += 1;
    renderQuestion();
  } else {
    renderReview();
  }
}

/* ---------- review ---------- */

function renderReview() {
  const round = currentRound();
  document.getElementById("review-kicker").textContent = roundLabel(round);
  document.getElementById("review-title").textContent = `${round.title} -- antwoorden`;

  const list = document.getElementById("review-list");
  list.innerHTML = "";
  round.questions.forEach((q, i) => {
    const li = document.createElement("li");
    li.className = "review-item";
    li.style.animationDelay = `${i * 0.06}s`;
    li.innerHTML = `
      <p class="review-q">${i + 1}. ${q.question}</p>
      <p class="review-a">${q.answer || ""}</p>
    `;
    list.appendChild(li);
  });

  showScreen("review");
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
    // No questions entered yet for this round -- skip straight to review (empty)
    renderReview();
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

/* ---------- wiring ---------- */

document.getElementById("btn-start").addEventListener("click", startQuiz);
document.getElementById("btn-round-start").addEventListener("click", startRound);
document.getElementById("btn-reveal").addEventListener("click", revealAnswer);
document.getElementById("btn-next-question").addEventListener("click", nextQuestion);
document.getElementById("btn-next-round").addEventListener("click", nextRound);
document.getElementById("btn-restart").addEventListener("click", restartQuiz);
document.getElementById("btn-export").addEventListener("click", exportQuizToJson);
document.getElementById("btn-export-end").addEventListener("click", exportQuizToJson);
