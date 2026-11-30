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

  /* A little Santa sleigh that occasionally flies across the background,
     purely for fun. Random direction, random height, random interval. */
  const SANTA_IMG_HTML = `<span class="bg-santa-inner"><img src="img/santa-sleigh.png" alt="" width="150" height="82" draggable="false" /></span>`;

  function spawnSanta() {
    const wrap = document.createElement("div");
    wrap.className = "bg-santa";
    wrap.innerHTML = SANTA_IMG_HTML;

    const topPct = 4 + Math.random() * 68;
    wrap.style.top = `${topPct}%`;

    const rightToLeft = Math.random() > 0.5;
    wrap.classList.add(rightToLeft ? "fly-rtl" : "fly-ltr");
    const duration = 10 + Math.random() * 5;
    wrap.style.animationDuration = `${duration}s`;

    layer.appendChild(wrap);
    setTimeout(() => wrap.remove(), duration * 1000 + 200);
  }

  function scheduleSanta() {
    const delay = 25000 + Math.random() * 35000; // every ~25-60s
    setTimeout(() => {
      spawnSanta();
      scheduleSanta();
    }, delay);
  }
  scheduleSanta();

  /* Testing shortcut: press K to trigger a Santa flyby on demand,
     without disturbing the random ~25-60s schedule above. */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "k" && event.key !== "K" && event.code !== "KeyK") return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    spawnSanta();
  });
})();
