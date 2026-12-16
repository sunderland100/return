// Return of the Light · V1
// Dates are local midnight in the visitor's device timezone.
// Edit the ISO date strings below if you want a different target time.
const EVENTS = {
  solstice: {
    title: 'Winter Solstice',
    kicker: 'THE LONGEST NIGHT',
    dateLabel: '21 December 2026',
    target: '2026-12-21T20:50:07Z',
    message: 'The turning is near.'
  },
  return: {
    title: 'The Return',
    kicker: 'THE LIGHT RETURNS',
    dateLabel: '1 February 2027',
    target: '2027-02-01T00:00:00Z',
    message: 'A little more light, every day.'
  }
};

const tabs = [...document.querySelectorAll('.tab')];
const title = document.getElementById('event-title');
const kicker = document.getElementById('event-kicker');
const dateLabel = document.getElementById('event-date');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const messageEl = document.getElementById('message');
let selected = 'solstice';

function selectEvent(name) {
  selected = name;
  const event = EVENTS[name];
  title.textContent = event.title;
  kicker.textContent = event.kicker;
  dateLabel.textContent = event.dateLabel;
  messageEl.textContent = event.message;
  tabs.forEach(tab => {
    const active = tab.dataset.target === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  update();
}

function update() {
  const remaining = new Date(EVENTS[selected].target).getTime() - Date.now();
  if (remaining <= 0) {
    daysEl.textContent = '000';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    messageEl.textContent = selected === 'solstice' ? 'The turning has come.' : 'The light is returning.';
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  daysEl.textContent = String(days).padStart(3, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}
tabs.forEach(tab => tab.addEventListener('click', () => selectEvent(tab.dataset.target)));
selectEvent('solstice');
setInterval(update, 1000);

// Register the service worker so the app can be installed and used offline.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}
