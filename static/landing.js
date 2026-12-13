// ── Scroll reveal ──
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));

// ── 3D tilt on category cards ──
const grid = document.getElementById('categoryGrid');
grid.addEventListener('mousemove', e => {
  const card = e.target.closest('.category-card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg');
  card.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 9 + 'deg');
});

// ── Hero: the code window tilts towards the mouse ──
const win = document.getElementById('lpWindow');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) addEventListener('mousemove', e => {
  win.style.setProperty('--ry', -18 + (e.clientX / innerWidth - 0.5) * 24 + 'deg');
  win.style.setProperty('--rx', 8 - (e.clientY / innerHeight - 0.5) * 16 + 'deg');
});

// ── Live bubble sort under the code ──
const bars = document.getElementById('lpBars');
const START = [62, 35, 88, 20, 74, 48, 95, 28, 56, 41];
let values = [...START], i = 0, j = 0;
bars.innerHTML = values.map(() => '<div></div>').join('');
function draw(active) {
  [...bars.children].forEach((bar, k) => {
    bar.style.height = values[k] + '%';
    bar.classList.toggle('on', k === active || k === active + 1);
    bar.classList.toggle('done', k >= values.length - i);
  });
}
function step() {
  if (i >= values.length) { values = [...START]; i = 0; j = 0; }
  if (values[j] > values[j + 1]) [values[j], values[j + 1]] = [values[j + 1], values[j]];
  draw(j);
  if (++j >= values.length - i - 1) { j = 0; i++; }
}
draw(0);
if (!calm) setInterval(step, 450);