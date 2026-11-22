/**
 * Ambient background effects for the "Nieuwjaar Vuurwerk" theme:
 * periodic firework bursts + a static field of twinkling stars.
 * Purely decorative, runs once on load.
 */

(function initBackgroundEffects() {
  const layer = document.getElementById("bg-fx");
  if (!layer) return;

  const fireworkColors = ["#ff6fae", "#ffd26a", "#6fd7ff", "#b06fff", "#6fffb0"];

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
})();
