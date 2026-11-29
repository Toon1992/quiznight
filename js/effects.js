/**
 * Ambient background effects for the Christmas theme: a twinkling fairy-light
 * garland swagged across the top of the page, a soft field of twinkling
 * stars, and -- for the end screen -- a festive shower of light-sparkles
 * (replacing the old fireworks). Purely decorative, runs once on load.
 */

(function initBackgroundEffects() {
  const layer = document.getElementById("bg-fx");
  if (!layer) return;

  const lightColors = ["#ffd23f", "#4fae79", "#ffffff", "#ff8f7a", "#ffb347", "#6fd7ff"];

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

  /* A swagged garland strand across the top: an SVG scalloped wire with a
     pine-green tint, and a string of twinkling bulbs hanging at each low
     point of the swag. */
  function buildTopGarland() {
    const wrap = document.createElement("div");
    wrap.className = "bg-garland-strand";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 1000 46");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.style.width = "100%";
    svg.style.height = "100%";

    const scallops = 10;
    const segment = 1000 / scallops;
    let d = `M 0 4`;
    for (let i = 0; i < scallops; i++) {
      const x1 = segment * i + segment * 0.5;
      const x2 = segment * (i + 1);
      d += ` Q ${x1} 40, ${x2} 4`;
    }
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#2f6b4f");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("opacity", "0.8");
    svg.appendChild(path);
    wrap.appendChild(svg);

    for (let i = 0; i < scallops; i++) {
      const bulb = document.createElement("span");
      bulb.className = "bg-bulb";
      const color = lightColors[i % lightColors.length];
      bulb.style.background = color;
      bulb.style.color = color;
      bulb.style.left = `${((segment * i + segment * 0.5) / 1000) * 100}%`;
      bulb.style.top = "34px";
      bulb.style.animationDelay = `-${(i % 6) * 0.4}s`;
      wrap.appendChild(bulb);
    }

    layer.appendChild(wrap);
  }

  spawnStars(40);
  buildTopGarland();

  /* Festive "lights" celebration for the end screen -- a shower of
     twinkling sparkle-bulbs popping in across the screen, instead of the
     old exploding firework bursts. */
  function spawnSparkleCluster() {
    const count = 10;
    for (let j = 0; j < count; j++) {
      const dot = document.createElement("span");
      dot.className = "bg-sparkle";
      const color = lightColors[Math.floor(Math.random() * lightColors.length)];
      dot.style.background = color;
      dot.style.color = color;
      dot.style.left = `${5 + Math.random() * 90}%`;
      dot.style.top = `${5 + Math.random() * 70}%`;
      dot.style.animationDelay = `${Math.random() * 0.4}s`;
      layer.appendChild(dot);
      setTimeout(() => dot.remove(), 1600);
    }
  }

  let finaleTimer = null;
  window.triggerFireworksFinale = function triggerFireworksFinale() {
    if (finaleTimer) clearInterval(finaleTimer);
    let bursts = 0;
    spawnSparkleCluster();
    finaleTimer = setInterval(() => {
      spawnSparkleCluster();
      bursts += 1;
      if (bursts >= 10) {
        clearInterval(finaleTimer);
        finaleTimer = null;
      }
    }, 450);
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
