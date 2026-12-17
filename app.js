// RETURN OF THE LIGHT · V3
// Both dates are fixed UTC instants, so all devices count to the same moment.
const EVENTS = {
  solstice: {
    title: 'Solstice',
    kicker: 'THE LONGEST NIGHT',
    date: '21 December 2026 · 20:50 GMT',
    target: '2026-12-21T20:50:07Z',
    message: 'The turning point.'
  },
  return: {
    title: 'Return',
    kicker: 'THE LIGHT RETURNS',
    date: '1 February 2027 · midnight',
    target: '2027-02-01T00:00:00Z',
    message: 'A little more light, every day.'
  }
};
const $ = id => document.getElementById(id);
let selected = null;
const scene = document.querySelector('.scene');
const panel = document.querySelector('.countdown-panel');
const home = document.querySelector('.home-button');
function choose(name) {
  selected = name;
  scene.dataset.view = name;
  panel.hidden = false;
  home.hidden = false;
  const event = EVENTS[name];
  $('event-title').textContent = event.title;
  $('event-kicker').textContent = event.kicker;
  $('event-date').textContent = event.date;
  $('message').textContent = event.message;
  document.querySelectorAll('.tab').forEach(button => {
    const active = button.dataset.choice === name;
    button.hidden = active;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  tick();
}
function tick() {
  if (!selected) return;
  const event = EVENTS[selected];
  const remaining = Math.max(0, new Date(event.target).getTime() - Date.now());
  const total = Math.floor(remaining / 1000);
  $('days').textContent = String(Math.floor(total / 86400)).padStart(2, '0');
  $('hours').textContent = String(Math.floor((total % 86400) / 3600)).padStart(2, '0');
  $('minutes').textContent = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
  $('seconds').textContent = String(total % 60).padStart(2, '0');
  if (remaining === 0) $('message').textContent = nameMessage();
}
function nameMessage() {
  return selected === 'solstice' ? 'The turning has come.' : 'The light is returning.';
}
document.querySelectorAll('.tab').forEach(button => button.addEventListener('click', () => choose(button.dataset.choice)));
home.addEventListener('click', () => { selected = null; scene.dataset.view = 'home'; panel.hidden = true; home.hidden = true; document.querySelectorAll('.tab').forEach(b => { b.hidden = false; b.classList.remove('active'); b.setAttribute('aria-pressed','false'); }); });
setInterval(tick, 1000);
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
