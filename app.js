const $ = s => document.querySelector(s);
const screens = [...document.querySelectorAll('.screen')];
const music = $('#music');
music.volume = 0.6;

/* give each photo row its total width-to-height ratio, so the pictures line up */
document.querySelectorAll('.row').forEach(r => {
  const sum = [...r.children].reduce((s, f) => s + parseFloat(f.style.getPropertyValue('--a')), 0);
  r.style.setProperty('--sum', sum);
});

let at = 0;
function go(i) {
  screens[at].classList.remove('on');
  at = i;
  screens[at].classList.add('on');
  document.body.dataset.stage = screens[at].dataset.for;
}
document.querySelectorAll('[data-next]').forEach(b => b.onclick = () => {
  if (at === 0) music.play().catch(() => {});
  go(at + 1);
});
$('#again').onclick = () => go(0);

$('#mute').onclick = e => {
  music.muted = !music.muted;
  e.target.textContent = 'Music: ' + (music.muted ? 'off' : 'on');
  e.target.setAttribute('aria-pressed', music.muted);
  e.target.blur();
};

/* quiet snow */
const cv = $('#snow'), g = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let flakes = [];
function size() {
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  flakes = Array.from({ length: Math.round(innerWidth / 18) }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    r: (Math.random() * 1.6 + .6) * devicePixelRatio, v: (Math.random() * .35 + .15) * devicePixelRatio,
    p: Math.random() * 6
  }));
}
size(); addEventListener('resize', size);
(function tick() {
  g.clearRect(0, 0, cv.width, cv.height);
  g.fillStyle = 'rgba(246,238,220,.55)';
  for (const f of flakes) {
    if (!calm) { f.y += f.v; f.p += .008; f.x += Math.sin(f.p) * .25; }
    if (f.y > cv.height) { f.y = -4; f.x = Math.random() * cv.width; }
    g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill();
  }
  requestAnimationFrame(tick);
})();

/* open a screen directly, e.g. index.html#3 */
if (/^#\d+$/.test(location.hash)) go(Math.min(+location.hash.slice(1), screens.length - 1));
