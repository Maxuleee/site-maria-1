const PASSWORD = '271025';

const form = document.getElementById('passwordForm');
const input = document.getElementById('passwordInput');
const lock = document.getElementById('lockScreen');
const site = document.getElementById('site');
const error = document.getElementById('passwordError');
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let musicOn = false;

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (input.value.trim() !== PASSWORD) {
    error.textContent = 'parolă greșită.';
    input.value = '';
    return;
  }

  lock.classList.add('hidden');
  site.classList.remove('hidden');
  window.scrollTo(0, 0);
});

musicBtn.addEventListener('click', async () => {
  try {
    if (!musicOn) {
      await music.play();
      musicOn = true;
      musicBtn.textContent = 'music on ♡';
    } else {
      music.pause();
      musicOn = false;
      musicBtn.textContent = '♡ music';
    }
  } catch (err) {
    musicBtn.textContent = 'add music.mp3';
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) entry.target.pause();
  });
}, { threshold: 0.05 });

document.querySelectorAll('video').forEach(v => videoObserver.observe(v));
