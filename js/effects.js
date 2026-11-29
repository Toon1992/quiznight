/**
 * Ambient background effects for the "Nieuwjaar Vuurwerk" theme:
 * periodic firework bursts + a static field of twinkling stars.
 * Purely decorative, runs once on load.
 */

(function initBackgroundEffects() {
  const layer = document.getElementById("bg-fx");
  if (!layer) return;

  const fireworkColors = ["#ffd23f", "#4fae79", "#ffffff", "#ff8f7a", "#ffb347"];

  function spawnStars(count) {
    for (let i = 0; i < count; i++) {
      const star = document.createElement("span");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 2.6}s`;
      layer.appendChild(star);
    }
  }

  function spawnFirework() {
    const burst = document.createElement("div");
    burst.style.position = "absolute";
    burst.style.left = `${10 + Math.random() * 80}%`;
    burst.style.top = `${10 + Math.random() * 55}%`;
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 14;

    for (let j = 0; j < particleCount; j++) {
      const dot = document.createElement("span");
      dot.className = "firework";
      const angle = (Math.PI * 2 * j) / particleCount;
      const dist = 50 + Math.random() * 40;
      dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      dot.style.background = color;
      burst.appendChild(dot);
    }

    layer.appendChild(burst);
    // bursts are a single 1.7s animation cycle (not infinite per-instance);
    // remove the DOM node once it's done to avoid unbounded growth.
    setTimeout(() => burst.remove(), 1800);
  }

  spawnStars(40);
  spawnFirework();
  setInterval(spawnFirework, 2200);

  /* Bigger, denser finale burst sequence for the end screen. */
  function spawnBigFirework() {
    const burst = document.createElement("div");
    burst.style.position = "absolute";
    burst.style.left = `${10 + Math.random() * 80}%`;
    burst.style.top = `${8 + Math.random() * 50}%`;
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 26;

    for (let j = 0; j < particleCount; j++) {
      const dot = document.createElement("span");
      dot.className = "firework firework-big";
      const angle = (Math.PI * 2 * j) / particleCount;
      const dist = 80 + Math.random() * 70;
      dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      dot.style.background = color;
      dot.style.color = color;
      burst.appendChild(dot);
    }

    layer.appendChild(burst);
    setTimeout(() => burst.remove(), 2200);
  }

  let finaleTimer = null;
  window.triggerFireworksFinale = function triggerFireworksFinale() {
    if (finaleTimer) clearInterval(finaleTimer);
    let bursts = 0;
    spawnBigFirework();
    finaleTimer = setInterval(() => {
      spawnBigFirework();
      if (Math.random() > 0.5) spawnFirework();
      bursts += 1;
      if (bursts >= 14) {
        clearInterval(finaleTimer);
        finaleTimer = null;
      }
    }, 350);
  };
})();

/**
 * Builds a lush, richly decorated garland down each side-decoration strip:
 * alternating pine tufts, ornament balls in several colors/sizes, the
 * occasional bow or candy cane, and twinkling lights -- repeated as many
 * times as needed to fill the strip's full height, however tall the
 * viewport is.
 */
(function buildSideGarlands() {
  const strips = [document.getElementById("deco-garland-left"), document.getElementById("deco-garland-right")];
  if (!strips[0] && !strips[1]) return;

  const ballColors = [
    { a: "#c23b32", b: "#6e1414", glow: "rgba(194, 59, 50, 0.55)" }, // red
    { a: "#d4af37", b: "#8a6a1a", glow: "rgba(212, 175, 55, 0.6)" }, // gold
    { a: "#4fae79", b: "#1f5436", glow: "rgba(79, 174, 121, 0.55)" }, // green
    { a: "#f0f0f0", b: "#9fa6ad", glow: "rgba(240, 240, 240, 0.55)" }, // silver
  ];
  const ballSizes = ["size-lg", "size-md", "size-sm"];
  const lightColors = ["#ffd23f", "#ff8f7a", "#6fd7ff", "#ffffff", "#4fae79"];

  function buildPine() {
    const pine = document.createElement("div");
    pine.className = "deco-pine";
    for (let i = 0; i < 5; i++) pine.appendChild(document.createElement("span"));
    return pine;
  }

  function buildUnit(i) {
    const unit = document.createElement("div");
    unit.className = "deco-unit";
    unit.appendChild(buildPine());

    const cycle = i % 4;
    if (cycle === 3) {
      const bow = document.createElement("div");
      bow.className = "deco-bow";
      const knot = document.createElement("div");
      knot.className = "knot";
      bow.appendChild(knot);
      unit.appendChild(bow);
    } else if (cycle === 2) {
      const cane = document.createElement("div");
      cane.className = "deco-cane";
      unit.appendChild(cane);
    } else {
      const ball = document.createElement("div");
      const color = ballColors[i % ballColors.length];
      const size = ballSizes[(i + Math.floor(i / ballColors.length)) % ballSizes.length];
      ball.className = `deco-ball ${size}`;
      ball.style.setProperty("--ball-a", color.a);
      ball.style.setProperty("--ball-b", color.b);
      ball.style.setProperty("--ball-glow", color.glow);
      unit.appendChild(ball);
    }

    const light = document.createElement("div");
    light.className = "deco-light";
    const lightColor = lightColors[i % lightColors.length];
    light.style.background = lightColor;
    light.style.color = lightColor;
    light.style.animationDelay = `-${(i % 5) * 0.4}s`;
    unit.appendChild(light);

    return unit;
  }

  function fill(strip) {
    if (!strip) return;
    strip.innerHTML = "";
    const unitHeight = 128;
    const needed = Math.max(6, Math.ceil((window.innerHeight * 1.3) / unitHeight));
    for (let i = 0; i < needed; i++) {
      strip.appendChild(buildUnit(i));
    }
  }

  strips.forEach(fill);
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => strips.forEach(fill), 200);
  });
})();
