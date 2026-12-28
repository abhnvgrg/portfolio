const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// How many of these are wrong? Every row you open turns one part of the bar red.
const rows = $$(".spot details");
const found = (row) => {
  if (row.classList.contains("hit")) return;
  row.classList.add("hit");
  const n = rows.filter((r) => r.classList.contains("hit")).length;
  $$(".bar i")[rows.indexOf(row)].classList.add("hit");
  $("#count").textContent = n === rows.length ? "All five" : `${n} so far`;
};
rows.forEach((row) => row.addEventListener("toggle", () => {
  if (row.open) setTimeout(() => found(row), calm ? 0 : row === rows[0] && !rows.some((r) => r.classList.contains("hit")) ? 1250 : 550);
}));
if (rows[0].open) setTimeout(() => found(rows[0]), calm ? 0 : 1250);

// The race runs in real time: 8.5 seconds against 4.9.
const race = $("#race"), LENGTH = 8.52;
const lanes = [[$(".slow", race), 8.52], [$(".fast", race), 4.88]];
let frame = 0;
const show = (t) => lanes.forEach(([lane, end]) => {
  const at = Math.min(t, end);
  $(".belt", lane).style.clipPath = `inset(0 ${100 - (at / LENGTH) * 100}% 0 0)`;
  $("output", lane).textContent = `${at.toFixed(1)} s`;
  lane.classList.toggle("done", t >= end);
});
const run = () => {
  cancelAnimationFrame(frame);
  if (calm) return show(LENGTH);
  race.classList.add("on");
  const start = performance.now();
  const step = (now) => {
    const t = (now - start) / 1000;
    show(t);
    if (t < LENGTH) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
};
$("#again").addEventListener("click", run);

const once = (el, act, part) => new IntersectionObserver(([e], seen) => {
  if (e.isIntersecting) { seen.disconnect(); act(); }
}, { threshold: part }).observe(el);
if (!calm) { show(0); race.classList.add("on"); }
once(race, run, 0.6);
once($("#drop"), () => $("#drop").classList.add("seen"), 0.5);
once($("#summit"), () => $("#summit").classList.add("seen"), 0.6);

// The chairs only move while you can see them.
new IntersectionObserver(([e]) => { $(".chairs").style.animationPlayState = e.isIntersecting ? "running" : "paused"; }).observe($(".cable"));

// NyayVault: each hash covers the entry and the hash before it, so an edit stops matching.
const entry = $$("#log li")[1];
$("#tamper").addEventListener("click", ({ target }) => {
  const changed = entry.classList.toggle("bad");
  $("time", entry).textContent = changed ? "11:40" : "09:40";
  $("code", entry).textContent = changed ? "3c9aaf85" : "25feb6bf";
  $("#verdict").textContent = changed ? "Caught. The hash no longer fits." : "";
  target.textContent = changed ? "Put it back" : "Change entry 2";
});

// ARTHUR waits for an answer.
$$("#arthur button").forEach((b, _, all) => b.addEventListener("click", () => {
  all.forEach((x) => x.setAttribute("aria-pressed", x === b));
  $("#arthur span").textContent = b.dataset.say;
}));
