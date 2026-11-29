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
  const SANTA_SVG = `
    <svg viewBox="0 0 220 80" width="150" height="55" xmlns="http://www.w3.org/2000/svg">
      <!-- the artwork is drawn with the sleigh on the local-right and the
           reindeer on the local-left; this outer flip puts the reindeer on
           local-right instead, so they lead (pull) rather than trail behind
           the sleigh once the fly-ltr/fly-rtl CSS animations move/mirror it. -->
      <g transform="translate(220,0) scale(-1,1)">
        <g fill="#140d0d">
          <path d="M6,46 Q14,30 26,36 Q34,40 30,48 Q24,54 14,52 Q6,50 6,46 Z"/>
          <path d="M12,36 L8,24 M12,36 L16,24" stroke="#140d0d" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="12" y1="50" x2="10" y2="62" stroke="#140d0d" stroke-width="3" stroke-linecap="round"/>
          <line x1="24" y1="52" x2="24" y2="64" stroke="#140d0d" stroke-width="3" stroke-linecap="round"/>
          <path d="M34,38 Q44,22 58,28 Q66,32 62,40 Q54,46 44,44 Q34,42 34,38 Z"/>
          <path d="M42,28 L38,16 M42,28 L46,16" stroke="#140d0d" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="42" y1="42" x2="40" y2="56" stroke="#140d0d" stroke-width="3" stroke-linecap="round"/>
          <line x1="56" y1="44" x2="56" y2="58" stroke="#140d0d" stroke-width="3" stroke-linecap="round"/>
          <path d="M30,46 Q50,52 70,50" stroke="#140d0d" stroke-width="1.6" fill="none"/>
          <path d="M66,46 Q92,20 118,34 L118,58 Q96,52 76,58 Q64,60 60,52 Q60,48 66,46 Z"/>
          <path d="M60,58 Q90,66 120,58 L120,64 Q90,72 58,64 Z"/>
          <path d="M118,34 Q128,28 130,18 Q126,24 118,28 Z"/>
          <circle cx="94" cy="30" r="11" fill="#c23b32"/>
          <path d="M86,22 Q92,6 104,12 Q98,10 92,18 Z" fill="#c23b32"/>
          <circle cx="103" cy="12" r="3" fill="#f5f5f5"/>
          <rect x="84" y="28" width="20" height="4" fill="#f5f5f5"/>
        </g>
      </g>
    </svg>
  `;

  function spawnSanta() {
    const wrap = document.createElement("div");
    wrap.className = "bg-santa";
    wrap.innerHTML = SANTA_SVG;

    const topPct = 6 + Math.random() * 28;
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
})();
