// The race: both charts share one clock and play once, when first seen.
const race = document.querySelector("#race");
const again = document.querySelector("#again");
const LENGTH = 8.52; // seconds across the full width of the chart
const lanes = [[".slow", 8.52], [".fast", 4.88]].map(([name, end]) => {
  const lane = race.querySelector(name);
  return { end, clock: lane.querySelector("output"), chart: lane.querySelector("svg") };
});
const show = (t) => lanes.forEach(({ end, clock, chart }) => {
  const at = Math.min(t, end);
  chart.style.clipPath = `inset(0 ${100 - (at / LENGTH) * 100}% 0 0)`;
  clock.textContent = `${at.toFixed(1)} s`;
});
function play() {
  const start = performance.now();
  again.hidden = true;
  requestAnimationFrame(function step(now) {
    const t = Math.max(0, (now - start) / 1000);
    show(t);
    if (t < LENGTH) requestAnimationFrame(step);
    else again.hidden = false;
  });
}
again.addEventListener("click", play);

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  show(0);
  new IntersectionObserver(([entry], seen) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    play();
  }, { threshold: 0.6 }).observe(race);
}
