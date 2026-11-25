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

const screens = {};
document.querySelectorAll(".screen").forEach((el) => {
  screens[el.dataset.screen] = el;
});

function showScreen(name) {
  document.querySelectorAll("audio").forEach((a) => a.pause());
  if (name !== "decade-intro" && ytPlayer && ytPlayer.pauseVideo) {
    try { ytPlayer.pauseVideo(); } catch (e) { /* ignore */ }
  }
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

function armDelayedButton(btnId, delayMs = NEXT_BUTTON_DELAY_MS) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = true;
  if (pendingButtonTimers[btnId]) clearTimeout(pendingButtonTimers[btnId]);
  pendingButtonTimers[btnId] = setTimeout(() => {
    btn.disabled = false;
  }, delayMs);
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

  const audioWrap = document.getElementById("question-audio");
  const audioPlayer = document.getElementById("audio-player");
  audioPlayer.pause();
  if (question.audio) {
    audioPlayer.src = question.audio;
    audioPlayer.currentTime = 0;
    audioWrap.classList.remove("hidden");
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
let ytPlayer = null;
let ytApiReady = false;
let pendingYoutubeId = null;

window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  ytApiReady = true;
  ytPlayer = new YT.Player("decade-yt-player", {
    height: "2",
    width: "2",
    host: "https://www.youtube-nocookie.com",
    playerVars: {
      autoplay: 0,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      iv_load_policy: 3,
      disablekb: 1,
      playsinline: 1,
    },
    events: {
      onReady: () => {
        if (pendingYoutubeId) {
          const id = pendingYoutubeId;
          pendingYoutubeId = null;
          loadAndPlayYoutube(id);
        }
      },
      onStateChange: onYtStateChange,
    },
  });
};

function onYtStateChange(event) {
  const toggleBtn = document.getElementById("btn-decade-toggle");
  if (!toggleBtn) return;
  if (event.data === YT.PlayerState.PLAYING) {
    toggleBtn.innerHTML = "&#10074;&#10074;";
    toggleBtn.setAttribute("aria-label", "Stop");
  } else {
    toggleBtn.innerHTML = "&#9658;";
    toggleBtn.setAttribute("aria-label", "Afspelen");
  }
}

function loadAndPlayYoutube(videoId) {
  if (!ytPlayer || !ytPlayer.loadVideoById) {
    pendingYoutubeId = videoId;
    return;
  }
  ytPlayer.loadVideoById({ videoId, startSeconds: 0 });
  // Browsers may block autoplay-with-sound until the host has interacted
  // with the page at least once -- the toggle button is the fallback.
  ytPlayer.playVideo?.();
}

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

  const toggleBtn = document.getElementById("btn-decade-toggle");
  toggleBtn.innerHTML = "&#9658;";
  toggleBtn.setAttribute("aria-label", "Afspelen");

  showScreen("decade-intro");
  armDelayedButton("btn-decade-next");
  armDelayedButton("btn-decade-toggle", 1000);

  if (decade.youtube) {
    loadAndPlayYoutube(decade.youtube);
  }
}

function toggleDecadeAudio() {
  if (!ytPlayer || !ytPlayer.getPlayerState) return;
  const playerState = ytPlayer.getPlayerState();
  if (playerState === YT.PlayerState.PLAYING) {
    ytPlayer.pauseVideo();
  } else {
    ytPlayer.playVideo();
  }
}

function continueFromDecade() {
  if (document.getElementById("btn-decade-next").disabled) return;
  pushHistory();
  renderQuestion();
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

/* ---------- URL shortcuts: jump straight to a round ----------
 * Works via ?round=<id|number> or #<id|number>, e.g.:
 *   ?round=2          -> round 2
 *   ?round=round-2     -> round 2 (id)
 *   ?round=tiebreaker  -> the tiebreaker
 * No UI buttons for this (deliberately not shown on the start screen) --
 * it's a convenience for the host to open/bookmark a specific round by URL.
 */

function jumpToRound(index) {
  if (index < 0 || index >= QUIZ.rounds.length) return;
  pushHistory();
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

const deepLinkRoundIndex = findRoundIndexFromUrl();
if (deepLinkRoundIndex >= 0) {
  jumpToRound(deepLinkRoundIndex);
}

/* ---------- wiring ---------- */

document.getElementById("btn-start").addEventListener("click", startQuiz);
document.getElementById("btn-round-start").addEventListener("click", startRound);
document.getElementById("btn-round-intro-back").addEventListener("click", goBack);
document.getElementById("btn-next-question").addEventListener("click", nextQuestion);
document.getElementById("btn-question-back").addEventListener("click", goBack);
document.getElementById("btn-round-end-continue").addEventListener("click", continueFromRoundEnd);
document.getElementById("btn-round-end-back").addEventListener("click", goBack);
document.getElementById("btn-review-next").addEventListener("click", reviewNext);
document.getElementById("btn-review-back").addEventListener("click", goBack);
document.getElementById("btn-restart").addEventListener("click", restartQuiz);
document.getElementById("btn-end-back").addEventListener("click", goBack);
document.getElementById("btn-play-audio").addEventListener("click", () => {
  document.getElementById("audio-player").play();
});
document.getElementById("btn-review-play-audio").addEventListener("click", () => {
  document.getElementById("review-audio-player").play();
});
document.getElementById("btn-decade-toggle").addEventListener("click", toggleDecadeAudio);
document.getElementById("btn-decade-back").addEventListener("click", goBack);
document.getElementById("btn-decade-next").addEventListener("click", continueFromDecade);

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
