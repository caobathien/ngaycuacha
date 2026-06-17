'use strict';

/* =============================================
   FATHER'S DAY GREETING WEBSITE — script.js
   Vanilla JavaScript · No frameworks
   ============================================= */

// ── State ──────────────────────────────────────
const state = {
  musicPlaying: false,
  envelopeOpened: false,
  quoteCurrent: 0,
  quoteTimer: null,

  heartTimer: null,
  bgAnimId: null,
  interacted: false,
};

// ── Quotes Data ────────────────────────────────
const QUOTES = [
  'A father is someone you look up to no matter how tall you grow.',
  'Dads are most ordinary men turned by love into heroes.',
  'Any man can be a father, but it takes someone special to be a dad.',
  'A good father is one of the most unsung, unpraised, unnoticed, and yet one of the most valuable assets in our society.',
  'The heart of a father is the masterpiece of nature.',
];

// ── Typewriter Data ────────────────────────────
const TYPEWRITER_TEXT = 'To the greatest Dad in the world…';

// ============================================================
//  LOADING SCREEN
// ============================================================
function initLoadingScreen() {
  const canvas = document.getElementById('loading-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Spawn golden particles on the loading canvas
  const particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.5,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.7 + 0.2,
  }));

  let rafId;
  function drawLoading() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = `hsl(${45 + Math.random() * 15}, 90%, 60%)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      p.alpha += (Math.random() - 0.5) * 0.04;
      p.alpha = Math.max(0.1, Math.min(0.9, p.alpha));
    });
    rafId = requestAnimationFrame(drawLoading);
  }
  drawLoading();

  // Progress bar
  const bar = document.getElementById('loading-bar');
  let prog = 0;
  const progInterval = setInterval(() => {
    prog += Math.random() * 4 + 1;
    if (prog > 100) prog = 100;
    bar.style.width = prog + '%';
    if (prog >= 100) {
      clearInterval(progInterval);
      setTimeout(() => {
        cancelAnimationFrame(rafId);
        document.getElementById('loading-screen').classList.add('fade-out');
        const main = document.getElementById('main-content');
        main.classList.remove('hidden');
        main.classList.add('visible');
        initMainExperience();
      }, 400);
    }
  }, 50);
}

// ============================================================
//  MAIN EXPERIENCE INIT
// ============================================================
function initMainExperience() {
  initBackground();
  initTypewriter();
  initEnvelope();
  createHearts();
  rotateQuotes();
  initGalleryEffects();
  initThankYouBtn();
  initMusicBtn();
  document.addEventListener('click', onFirstInteract, { once: true });
  document.addEventListener('keydown', onFirstInteract, { once: true });
}

function onFirstInteract() {
  state.interacted = true;
  initializeMusic(true);
}

// ============================================================
//  BACKGROUND CANVAS
// ============================================================
function initBackground() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const dots = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
    hue: 40 + Math.random() * 20,
  }));

  // Bokeh circles
  const bokeh = Array.from({ length: 18 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 80 + 30,
    alpha: Math.random() * 0.06 + 0.01,
    speed: Math.random() * 0.3 + 0.1,
    dir: Math.random() * Math.PI * 2,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bokeh
    bokeh.forEach(b => {
      const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grd.addColorStop(0, `rgba(212,160,23,${b.alpha})`);
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      b.x += Math.cos(b.dir) * b.speed;
      b.y += Math.sin(b.dir) * b.speed;
      if (b.x < -b.r) b.x = canvas.width + b.r;
      if (b.x > canvas.width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = canvas.height + b.r;
      if (b.y > canvas.height + b.r) b.y = -b.r;
    });

    // Sparkle dots
    dots.forEach(d => {
      ctx.save();
      ctx.globalAlpha = d.alpha;
      ctx.fillStyle = `hsl(${d.hue}, 85%, 65%)`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = canvas.width;
      if (d.x > canvas.width) d.x = 0;
      if (d.y < 0) d.y = canvas.height;
      if (d.y > canvas.height) d.y = 0;
      d.alpha += (Math.random() - 0.5) * 0.03;
      d.alpha = Math.max(0.05, Math.min(0.6, d.alpha));
    });

    state.bgAnimId = requestAnimationFrame(draw);
  }
  draw();
}

// ============================================================
//  TYPEWRITER
// ============================================================
function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  let i = 0;
  function type() {
    if (i <= TYPEWRITER_TEXT.length) {
      el.textContent = TYPEWRITER_TEXT.slice(0, i);
      i++;
      setTimeout(type, 65);
    }
  }
  setTimeout(type, 1200);
}

// ============================================================
//  MUSIC SYSTEM
// ============================================================
function initializeMusic(autoStart = false) {
  const audio = document.getElementById('bg-music');
  if (autoStart && !state.musicPlaying) {
    audio.volume = 0;
    audio.play().then(() => {
      state.musicPlaying = true;
      updateMusicBtn();
      fadeInVolume(audio, 0.45, 2000);
    }).catch(() => {});
  }
}

function initMusicBtn() {
  const btn = document.getElementById('music-btn');
  btn.addEventListener('click', () => {
    const audio = document.getElementById('bg-music');
    if (state.musicPlaying) {
      audio.pause();
      state.musicPlaying = false;
    } else {
      audio.play().then(() => {
        state.musicPlaying = true;
        if (audio.volume < 0.1) fadeInVolume(audio, 0.45, 1500);
      }).catch(() => {});
    }
    updateMusicBtn();
    state.interacted = true;
  });
}

function updateMusicBtn() {
  document.getElementById('music-icon').textContent = state.musicPlaying ? '🔊' : '🔇';
}

function fadeInVolume(audio, target, duration) {
  const steps = 40;
  const interval = duration / steps;
  const increment = target / steps;
  let vol = 0;
  const t = setInterval(() => {
    vol = Math.min(vol + increment, target);
    audio.volume = vol;
    if (vol >= target) clearInterval(t);
  }, interval);
}

// ============================================================
//  ENVELOPE
// ============================================================
function initEnvelope() {
  const wrapper = document.getElementById('envelope-wrapper');
  wrapper.addEventListener('click', () => {
    if (!state.envelopeOpened) openEnvelope();
  });
}

function openEnvelope() {
  state.envelopeOpened = true;
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  const prompt = document.getElementById('click-prompt');
  const hint = document.getElementById('envelope-hint');

  // Hide prompt & hint
  if (prompt) prompt.classList.add('hidden');
  if (hint) hint.style.opacity = '0';

  // Open flap
  envelope.classList.add('open');

  // After flap opens, slide letter up
  setTimeout(() => {
    letter.classList.add('open');
    revealLetterLines();
  }, 600);

  // Confetti celebration
  setTimeout(() => createConfetti(), 900);

  // Glow boost
  document.body.style.setProperty('--gold-glow', '#ffe680');
}

function revealLetterLines() {
  const lines = document.querySelectorAll('.line-reveal');
  lines.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 200);
  });
}



// ============================================================
//  CONFETTI
// ============================================================
function createConfetti() {
  const container = document.getElementById('hearts-container');
  const TYPES = ['💛','⭐','✨','🌟','💫','❤️'];
  const total = 60;

  for (let i = 0; i < total; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'heart-float';
      el.textContent = TYPES[Math.floor(Math.random() * TYPES.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.fontSize = (Math.random() * 18 + 12) + 'px';
      el.style.animationDuration = (Math.random() * 3 + 3) + 's';
      el.style.animationDelay = '0s';
      container.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 80);
  }
}

// ============================================================
//  FLOATING HEARTS
// ============================================================
function createHearts() {
  const container = document.getElementById('hearts-container');
  const HEARTS = ['❤','💛','🧡','💕','💖'];

  function spawnHeart() {
    const el = document.createElement('div');
    el.className = 'heart-float';
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 14 + 10) + 'px';
    el.style.animationDuration = (Math.random() * 5 + 6) + 's';
    el.style.opacity = String(Math.random() * 0.4 + 0.3);
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  spawnHeart();
  state.heartTimer = setInterval(spawnHeart, 900);
}

// ============================================================
//  QUOTES ROTATOR
// ============================================================
function rotateQuotes() {
  const el = document.getElementById('quote-text');
  const dots = document.querySelectorAll('.dot');

  function showQuote(index) {
    el.classList.add('fade-out');
    setTimeout(() => {
      el.textContent = QUOTES[index];
      el.classList.remove('fade-out');
    }, 500);
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  dots.forEach((d, i) => {
    d.addEventListener('click', () => {
      clearInterval(state.quoteTimer);
      state.quoteCurrent = i;
      showQuote(i);
      state.quoteTimer = setInterval(advance, 5000);
    });
  });

  function advance() {
    state.quoteCurrent = (state.quoteCurrent + 1) % QUOTES.length;
    showQuote(state.quoteCurrent);
  }

  state.quoteTimer = setInterval(advance, 5000);
}

// ============================================================
//  GALLERY EFFECTS
// ============================================================
function galleryEffects() {
  const items = document.querySelectorAll('.gallery-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
  });
}

function initGalleryEffects() {
  galleryEffects();
}

// ============================================================
//  THANK YOU BUTTON
// ============================================================
function initThankYouBtn() {
  const btn = document.getElementById('thankyou-btn');
  const msg = document.getElementById('floating-message');

  btn.addEventListener('click', () => {
    // Burst hearts
    const count = 20;
    const container = document.getElementById('hearts-container');
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'heart-float';
        el.textContent = ['❤','💛','💖','💕'][Math.floor(Math.random() * 4)];
        el.style.left = (30 + Math.random() * 40) + 'vw';
        el.style.fontSize = (Math.random() * 20 + 14) + 'px';
        el.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
      }, i * 60);
    }

    // Show floating message
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 3000);

    // Button glow pulse
    btn.style.boxShadow = '0 0 80px rgba(240,192,64,1), 0 0 40px rgba(255,100,100,0.5)';
    setTimeout(() => btn.style.boxShadow = '', 800);
  });
}

// ============================================================
//  SCROLL REVEAL (sections)
// ============================================================
function initScrollReveal() {
  const targets = document.querySelectorAll('.hero-section, .father-image-section, .envelope-section, .gallery-section, .quotes-section, .thankyou-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach(t => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(40px)';
    t.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
    observer.observe(t);
  });
}



// ============================================================
//  BOOT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
});
