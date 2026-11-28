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

/* Back navigation ("Vorige") is a simple undo stack: every forward action
 * pushes a snapshot of {screen, roundIndex, questionIndex, reviewIndex}
 * before it changes anything; goBack() pops it and re-renders that exact
 * screen/state without pushing a new entry. */
const navHistory = [];

/* Fisher-Yates shuffle (non-mutating) -- used to randomize multiple-choice
 * option order so the correct answer isn't always in the same spot. */
function shuffled(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const screens = {};

/* Crisp SVG play/pause icons for the icon-only toggle buttons (decade audio,
 * question/review sound fragments) -- a plain unicode glyph (e.g. "▶")
 * renders squished/off-center depending on the font, an inline SVG always
 * looks right. */
const ICON_PLAY_SVG =
  '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const ICON_PAUSE_SVG =
  '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/></svg>';
document.querySelectorAll(".screen").forEach((el) => {
  screens[el.dataset.screen] = el;
});

function showScreen(name) {
  document.querySelectorAll("audio").forEach((a) => a.pause());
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

function decadeBefore(round, questionIndex) {
  return (round.decades || []).find((d) => d.beforeIndex === questionIndex);
}

function roundLabel(round) {
  if (round.kind === "tiebreaker") return "Tiebreaker";
  return `Ronde ${round.number}`;
}

/* ---------- back navigation (undo stack) ---------- */

function pushHistory() {
  const activeScreen = document.querySelector(".screen.active");
  if (!activeScreen) return;
  navHistory.push({
    screen: activeScreen.dataset.screen,
    roundIndex: state.roundIndex,
    questionIndex: state.questionIndex,
    reviewIndex: state.reviewIndex,
  });
}

function renderScreenByName(name) {
  switch (name) {
    case "start":
      showScreen("start");
      break;
    case "round-intro":
      renderRoundIntro();
      break;
    case "question":
      renderQuestion();
      break;
    case "decade-intro":
      renderDecadeIntro(decadeBefore(currentRound(), state.questionIndex));
      break;
    case "round-end":
      renderRoundEnd();
      break;
    case "review":
      renderReviewQuestion();
      break;
    case "end":
      renderEnd();
      break;
    default:
      break;
  }
}

function goBack() {
  const prev = navHistory.pop();
  if (!prev) return;
  state.roundIndex = prev.roundIndex;
  state.questionIndex = prev.questionIndex;
  state.reviewIndex = prev.reviewIndex;
  renderScreenByName(prev.screen);
}

/* ---------- "Volgende"-knoppen pas na 3 seconden actief ---------- */

const NEXT_BUTTON_DELAY_MS = 3000;
const pendingButtonTimers = {};

function armDelayedButton(btnId, delayMs = NEXT_BUTTON_DELAY_MS, options = {}) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const showCountdown = options.showCountdown !== false;

  if (pendingButtonTimers[btnId]) {
    clearTimeout(pendingButtonTimers[btnId].timeout);
    clearInterval(pendingButtonTimers[btnId].interval);
  }
  if (showCountdown && !btn.dataset.originalLabel) {
    btn.dataset.originalLabel = btn.textContent;
  }
  const originalLabel = btn.dataset.originalLabel;

  if (typeof SKIP_DELAY !== "undefined" && SKIP_DELAY) {
    if (showCountdown) btn.innerHTML = originalLabel;
    btn.disabled = false;
    return;
  }

  btn.disabled = true;
  if (showCountdown) {
    btn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>';
    btn.setAttribute("aria-label", `${originalLabel} -- nog even wachten`);
  }

  const timeout = setTimeout(() => {
    if (showCountdown) {
      btn.innerHTML = originalLabel;
      btn.removeAttribute("aria-label");
    }
    btn.disabled = false;
  }, delayMs);

  pendingButtonTimers[btnId] = { timeout, interval: null };
}

/* ---------- round intro ---------- */

const GIFT_SHAPES = [
  { shape: "shape-box", html: '<div class="wrap"></div><div class="lid"></div><div class="rv"></div><div class="rh"></div><div class="knot"></div>' },
  { shape: "shape-ball", html: '<div class="wrap"></div><div class="rv"></div><div class="rh"></div><div class="cap"></div>' },
  { shape: "shape-cyl", html: '<div class="wrap"></div><div class="band"></div><div class="bow"></div>' },
  { shape: "shape-sack", html: '<div class="wrap"></div><div class="neck"></div><div class="tie"></div>' },
  { shape: "shape-hat", html: '<div class="wrap"></div><div class="lid"></div><div class="bow"></div>' },
];

function giftShapeForRound(round) {
  const index = round.number != null ? (round.number - 1) % GIFT_SHAPES.length : 1;
  return GIFT_SHAPES[index];
}

function spawnGiftBurstAndConfetti() {
  const giftEl = document.getElementById("ri-gift");
  const burst = document.createElement("div");
  burst.className = "ri-burst";
  giftEl.appendChild(burst);
  setTimeout(() => burst.remove(), 650);
  const colors = ["#ffd26a", "#ff6fae", "#f7efdc", "#6fd7ff"];
  for (let i = 0; i < 24; i++) {
    const c = document.createElement("div");
    c.className = "ri-confetti";
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 140;
    c.style.setProperty("--cx", (Math.cos(angle) * dist) + "px");
    c.style.setProperty("--cr", (Math.random() * 540 - 270) + "deg");
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (0.9 + Math.random() * 0.6) + "s";
    c.style.left = (48 + Math.random() * 4) + "%";
    giftEl.appendChild(c);
    setTimeout(() => c.remove(), 1700);
  }
}

function openRoundGift() {
  const heroFly = document.getElementById("ri-hero-fly");
  const heroTilt = document.getElementById("ri-hero-tilt");
  if (heroFly.classList.contains("ri-opening")) return;
  heroFly.classList.add("ri-opening", "ri-disabled");
  heroTilt.classList.add("ri-open");
  document.getElementById("ri-hint").style.opacity = "0";
  spawnGiftBurstAndConfetti();
}

function renderRoundIntro() {
  const round = currentRound();
  document.getElementById("round-kicker").textContent = roundLabel(round);
  const titleEl = document.getElementById("round-title");
  titleEl.textContent = round.title || "";
  titleEl.classList.toggle("hidden", !round.title);
  document.getElementById("round-subtitle").textContent = round.subtitle || "";

  // reset the gift to its unopened state every time this screen renders
  // (first visit, or "Vorige" back into it) and re-skin it for this round.
  const heroFly = document.getElementById("ri-hero-fly");
  const heroTilt = document.getElementById("ri-hero-tilt");
  const giftEl = document.getElementById("ri-gift");
  const hint = document.getElementById("ri-hint");
  heroFly.classList.remove("ri-opening", "ri-disabled");
  heroTilt.classList.remove("ri-open");
  giftEl.querySelectorAll(".ri-burst, .ri-confetti").forEach((n) => n.remove());
  const skin = giftShapeForRound(round);
  giftEl.className = "ri-gift ri-glow gift " + skin.shape;
  giftEl.innerHTML = skin.html;
  hint.style.opacity = "0.9";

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

  const audioWrap = document.getElementById("question-audio");
  const audioPlayer = document.getElementById("audio-player");
  audioPlayer.pause();
  if (question.audio) {
    audioPlayer.src = question.audio;
    audioPlayer.currentTime = 0;
    audioWrap.classList.remove("hidden");
    document.getElementById("btn-play-audio").innerHTML = ICON_PLAY_SVG;
    document.getElementById("btn-play-audio").setAttribute("aria-label", "Afspelen");
    if (question.autoplay) {
      // Browsers may block autoplay-with-sound until the host has interacted
      // with the page at least once -- the manual play button is the fallback.
      audioPlayer.play()?.catch(() => {});
    }
  } else {
    audioWrap.classList.add("hidden");
    audioPlayer.removeAttribute("src");
  }

  const optionsEl = document.getElementById("question-options");
  optionsEl.innerHTML = "";
  if (question.options && question.options.length) {
    shuffled(question.options).forEach((opt) => {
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
  armDelayedButton("btn-next-question");
}

function goToQuestionOrDecade(index) {
  state.questionIndex = index;
  const decade = decadeBefore(currentRound(), index);
  if (decade) {
    renderDecadeIntro(decade);
  } else {
    renderQuestion();
  }
}

function nextQuestion() {
  if (document.getElementById("btn-next-question").disabled) return;
  pushHistory();
  const round = currentRound();
  if (state.questionIndex < round.questions.length - 1) {
    goToQuestionOrDecade(state.questionIndex + 1);
  } else if (round.kind === "tiebreaker") {
    // exception: the tiebreaker has no review page -- straight to the next round
    nextRound();
  } else {
    renderRoundEnd();
  }
}

/* ---------- decade showcase (festive interlude, not a scored question) ---------- */

const decadeThemeClasses = [];

function renderDecadeIntro(decade) {
  const screen = document.getElementById("screen-decade");
  decadeThemeClasses.forEach((cls) => screen.classList.remove(cls));
  if (decade.theme) {
    const cls = `theme-${decade.theme}`;
    screen.classList.add(cls);
    if (!decadeThemeClasses.includes(cls)) decadeThemeClasses.push(cls);
  }

  document.getElementById("decade-title").textContent = decade.label || "";
  document.getElementById("decade-emoji").textContent = decade.emoji || "";

  const audio = document.getElementById("decade-audio-player");
  const toggleBtn = document.getElementById("btn-decade-toggle");
  audio.pause();
  audio.src = decade.audio || "";
  audio.currentTime = 0;
  toggleBtn.innerHTML = ICON_PLAY_SVG;
  toggleBtn.setAttribute("aria-label", "Afspelen");

  showScreen("decade-intro");
  armDelayedButton("btn-decade-next");
  armDelayedButton("btn-decade-toggle", 1000, { showCountdown: false });

  if (decade.audio) {
    // Browsers may block autoplay-with-sound until the host has interacted
    // with the page at least once -- the toggle button is the fallback.
    audio.play()?.catch(() => {});
  }
}

function toggleDecadeAudio() {
  const audio = document.getElementById("decade-audio-player");
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function continueFromDecade() {
  if (document.getElementById("btn-decade-next").disabled) return;
  pushHistory();
  renderQuestion();
}

/* ---------- round end (shown after the last question, before the answers) ---------- */

const ROUND_END_SECONDS = 3;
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
  pushHistory();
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
  pushHistory();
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

  const reviewAudioWrap = document.getElementById("review-audio");
  const reviewAudioPlayer = document.getElementById("review-audio-player");
  reviewAudioPlayer.pause();
  if (question.audio) {
    reviewAudioPlayer.src = question.audio;
    reviewAudioPlayer.currentTime = 0;
    reviewAudioWrap.classList.remove("hidden");
    document.getElementById("btn-review-play-audio").innerHTML = ICON_PLAY_SVG;
    document.getElementById("btn-review-play-audio").setAttribute("aria-label", "Afspelen");
  } else {
    reviewAudioWrap.classList.add("hidden");
    reviewAudioPlayer.removeAttribute("src");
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
  armDelayedButton("btn-review-next");
}

function reviewNext() {
  if (document.getElementById("btn-review-next").disabled) return;
  pushHistory();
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
    renderEnd();
  }
}

function renderEnd() {
  showScreen("end");
  if (window.triggerFireworksFinale) window.triggerFireworksFinale();
}

/* ---------- round start ---------- */

function startRound() {
  pushHistory();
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
  goToQuestionOrDecade(0);
}

/* ---------- global start / restart ---------- */

function startQuiz() {
  pushHistory();
  state.roundIndex = 0;
  state.questionIndex = 0;
  document.getElementById("quiz-title").textContent = QUIZ.title;
  renderRoundIntro();
}

function restartQuiz() {
  startQuiz();
}

/* ---------- URL shortcuts: jump straight to a round/question, skip delays ----------
 * Works via ?round=<id|number> or #<id|number>, e.g.:
 *   ?round=2          -> round 2
 *   ?round=round-2     -> round 2 (id)
 *   ?round=tiebreaker  -> the tiebreaker
 * Optionally combine with ?question=<n> (1-based) to jump straight to a
 * specific question within that round, e.g. ?round=2&question=3 -> round 2,
 * question 3 (skips the round-intro screen and any decade interlude in between).
 * Optionally add ?notimer=1 to disable the ~3s "Volgende"-button delay (and the
 * decade play-button's 1s delay) everywhere -- handy for a host doing a dry run.
 * No UI buttons for any of this (deliberately not shown on the start screen) --
 * it's a convenience for the host to open/bookmark a specific spot by URL.
 */

function jumpToRound(index, questionIndex) {
  if (index < 0 || index >= QUIZ.rounds.length) return;
  pushNaturalHistoryTo(index, questionIndex);
  state.roundIndex = index;
  state.questionIndex = 0;
  document.getElementById("quiz-title").textContent = QUIZ.title;
  const round = QUIZ.rounds[index];
  const url = new URL(location.href);
  const params = new URLSearchParams(url.search);
  params.set("round", round.id);
  const hasQuestion = questionIndex != null && questionIndex >= 0 && round.questions && questionIndex < round.questions.length;
  if (hasQuestion) {
    params.set("question", String(questionIndex + 1));
  } else {
    params.delete("question");
  }
  url.search = `?${params.toString()}`;
  url.hash = "";
  history.replaceState(null, "", url);
  if (hasQuestion) {
    goToQuestionOrDecade(questionIndex);
  } else {
    renderRoundIntro();
  }
}

/* Rebuilds the undo stack as if the host had played through normally up to
 * (targetRoundIndex, targetQuestionIndex), instead of just remembering
 * whatever screen happened to be active before the URL jump -- so "Vorige"
 * from a deep-linked spot walks back one natural step at a time (previous
 * question/decade/round-end/review/...), not straight back to the start. */
function pushNaturalHistoryTo(targetRoundIndex, targetQuestionIndex) {
  navHistory.length = 0;
  navHistory.push({ screen: "start", roundIndex: 0, questionIndex: 0, reviewIndex: 0 });

  for (let r = 0; r <= targetRoundIndex; r++) {
    const round = QUIZ.rounds[r];
    const isTargetRound = r === targetRoundIndex;
    navHistory.push({ screen: "round-intro", roundIndex: r, questionIndex: 0, reviewIndex: 0 });

    const qCount = round.questions ? round.questions.length : 0;
    const walkUpTo = isTargetRound
      ? targetQuestionIndex != null && targetQuestionIndex >= 0 && targetQuestionIndex < qCount
        ? targetQuestionIndex
        : 0
      : qCount;

    for (let q = 0; q < walkUpTo; q++) {
      const decade = decadeBefore(round, q);
      if (decade) {
        navHistory.push({ screen: "decade-intro", roundIndex: r, questionIndex: q, reviewIndex: 0 });
      }
      navHistory.push({ screen: "question", roundIndex: r, questionIndex: q, reviewIndex: 0 });
    }

    if (!isTargetRound && round.kind !== "tiebreaker" && qCount > 0) {
      navHistory.push({ screen: "round-end", roundIndex: r, questionIndex: qCount - 1, reviewIndex: 0 });
      for (let q = 0; q < qCount; q++) {
        navHistory.push({ screen: "review", roundIndex: r, questionIndex: qCount - 1, reviewIndex: q });
      }
    }
  }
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

function findQuestionIndexFromUrl() {
  const params = new URLSearchParams(location.search);
  const value = params.get("question") || params.get("vraag");
  if (!value) return -1;
  const n = parseInt(value, 10);
  if (Number.isNaN(n) || n < 1) return -1;
  return n - 1; // URL is 1-based, internal state is 0-based
}

const SKIP_DELAY = (() => {
  const v = (new URLSearchParams(location.search).get("notimer") || "").trim().toLowerCase();
  return v === "1" || v === "true" || v === "yes" || v === "ja";
})();

const deepLinkRoundIndex = findRoundIndexFromUrl();
if (deepLinkRoundIndex >= 0) {
  jumpToRound(deepLinkRoundIndex, findQuestionIndexFromUrl());
}

/* ---------- wiring ---------- */

document.getElementById("btn-start").addEventListener("click", startQuiz);
document.getElementById("btn-round-start").addEventListener("click", startRound);
document.getElementById("btn-round-intro-back").addEventListener("click", goBack);
document.getElementById("ri-gift").addEventListener("click", openRoundGift);
document.getElementById("btn-next-question").addEventListener("click", nextQuestion);
document.getElementById("btn-question-back").addEventListener("click", goBack);
document.getElementById("btn-round-end-continue").addEventListener("click", continueFromRoundEnd);
document.getElementById("btn-round-end-back").addEventListener("click", goBack);
document.getElementById("btn-review-next").addEventListener("click", reviewNext);
document.getElementById("btn-review-back").addEventListener("click", goBack);
document.getElementById("btn-restart").addEventListener("click", restartQuiz);
document.getElementById("btn-end-back").addEventListener("click", goBack);
function setupAudioToggle(toggleBtnId, audioId) {
  const btn = document.getElementById(toggleBtnId);
  const audio = document.getElementById(audioId);
  if (!btn || !audio) return;
  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()?.catch(() => {});
    } else {
      audio.pause();
    }
  });
  const setPlaying = () => {
    btn.innerHTML = ICON_PAUSE_SVG;
    btn.setAttribute("aria-label", "Stop");
  };
  const setStopped = () => {
    btn.innerHTML = ICON_PLAY_SVG;
    btn.setAttribute("aria-label", "Afspelen");
  };
  audio.addEventListener("play", setPlaying);
  audio.addEventListener("pause", setStopped);
  audio.addEventListener("ended", setStopped);
}
setupAudioToggle("btn-play-audio", "audio-player");
setupAudioToggle("btn-review-play-audio", "review-audio-player");
document.getElementById("btn-decade-toggle").addEventListener("click", toggleDecadeAudio);
document.getElementById("btn-decade-back").addEventListener("click", goBack);
document.getElementById("btn-decade-next").addEventListener("click", continueFromDecade);
(() => {
  const audio = document.getElementById("decade-audio-player");
  const toggleBtn = document.getElementById("btn-decade-toggle");
  audio.addEventListener("play", () => {
    toggleBtn.innerHTML = ICON_PAUSE_SVG;
    toggleBtn.setAttribute("aria-label", "Stop");
  });
  audio.addEventListener("pause", () => {
    toggleBtn.innerHTML = ICON_PLAY_SVG;
    toggleBtn.setAttribute("aria-label", "Afspelen");
  });
  audio.addEventListener("ended", () => {
    toggleBtn.innerHTML = ICON_PLAY_SVG;
    toggleBtn.setAttribute("aria-label", "Afspelen");
  });
})();

/* Enter/Space trigger the active screen's primary action -- handy for live play. */
const primaryActionByScreen = {
  start: startQuiz,
  "round-intro": startRound,
  question: nextQuestion,
  "decade-intro": continueFromDecade,
  "round-end": continueFromRoundEnd,
  review: reviewNext,
  end: restartQuiz,
};

document.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    // Backspace can trigger browser back-navigation -- always prevent that here.
    event.preventDefault();
    goBack();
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
