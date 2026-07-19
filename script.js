/* =========================================================
   For You — script.js
   Pure vanilla JS. No dependencies.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. STARFIELD CANVAS ---------- */
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = document.body.scrollHeight;
    buildStars();
  }

  function buildStars(){
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + .3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * .015 + .005
    }));
  }

  function drawStars(t){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const twinkle = (Math.sin(t * s.speed + s.phase) + 1) / 2;
      ctx.globalAlpha = .25 + twinkle * .75;
      ctx.fillStyle = '#FFFBF2';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawStars);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  requestAnimationFrame(drawStars);

  /* ---------- 2. PETALS + FIREFLIES ---------- */
  const petalsLayer = document.querySelector('.petals-layer');
  for (let i = 0; i < 22; i++){
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
    p.style.animationDuration = (8 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = .5 + Math.random() * .4;
    petalsLayer.appendChild(p);
  }

  const fireflyLayer = document.querySelector('.fireflies');
  for (let i = 0; i < 16; i++){
    const f = document.createElement('div');
    f.className = 'firefly';
    f.style.left = Math.random() * 100 + '%';
    f.style.top = Math.random() * 100 + '%';
    f.style.animationDuration = (4 + Math.random() * 4) + 's';
    f.style.animationDelay = (Math.random() * 4) + 's';
    fireflyLayer.appendChild(f);
  }

  const birdsLayer = document.querySelector('.birds');
  for (let i = 0; i < 6; i++){
    const b = document.createElement('div');
    b.className = 'bird';
    b.textContent = '𓅃';
    b.style.top = (10 + Math.random() * 40) + '%';
    b.style.animationDuration = (14 + Math.random() * 10) + 's';
    b.style.animationDelay = (Math.random() * 8) + 's';
    birdsLayer.appendChild(b);
  }

  /* ---------- 3. CURSOR SPARKLE TRAIL ---------- */
  const sparkleHost = document.getElementById('sparkle-trail');
  let lastSparkle = 0;
  function addSparkle(x, y){
    const now = Date.now();
    if (now - lastSparkle < 40) return;
    lastSparkle = now;
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    sparkleHost.appendChild(s);
    setTimeout(() => s.remove(), 950);
  }
  window.addEventListener('pointermove', e => addSparkle(e.clientX, e.clientY));

  /* ---------- 4. SCROLL REVEAL ---------- */
  const revealables = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .2 });
  revealables.forEach(el => io.observe(el));

  /* ---------- 5. LANDING ENTER ---------- */
  const enterBtn = document.getElementById('enter-btn');
  const landing = document.getElementById('landing');
  enterBtn.addEventListener('click', () => {
    landing.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
    landing.style.opacity = '0';
    landing.style.transform = 'scale(1.04)';
    document.getElementById('garden-intro').scrollIntoView({ behavior: 'smooth' });
    startMusic();
  });

  /* ---------- 6. MUSIC TOGGLE (optional, no source bundled) ---------- */
  const musicBtn = document.getElementById('music-toggle');
  const audioEl = document.getElementById('bg-music');
  let musicStarted = false;

  function startMusic(){
    if (musicStarted || !audioEl.querySelector('source').src) return;
    audioEl.play().then(() => {
      musicStarted = true;
      musicBtn.classList.add('playing');
    }).catch(() => { /* autoplay blocked; user can press the toggle */ });
  }

  musicBtn.addEventListener('click', () => {
    if (!audioEl.querySelector('source').src){
      musicBtn.title = 'Add a track source in index.html to enable music';
      return;
    }
    if (audioEl.paused){
      audioEl.play();
      musicBtn.classList.add('playing');
    } else {
      audioEl.pause();
      musicBtn.classList.remove('playing');
    }
  });

  /* ---------- 7. INTERACTIVE TILES ---------- */
  function spawnAt(el, className, content, lifespan, extraStyle){
    const rect = el.getBoundingClientRect();
    const node = document.createElement('div');
    node.className = className;
    node.textContent = content;
    node.style.left = (rect.left + rect.width / 2) + 'px';
    node.style.top = (rect.top + rect.height / 2) + 'px';
    if (extraStyle) Object.assign(node.style, extraStyle);
    document.body.appendChild(node);
    setTimeout(() => node.remove(), lifespan);
  }

  document.getElementById('tile-heart').addEventListener('click', (e) => {
    for (let i = 0; i < 24; i++){
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 140;
      spawnAt(e.currentTarget, 'burst-heart', '❤', 1150, {
        '--bx': Math.cos(angle) * dist + 'px',
        '--by': Math.sin(angle) * dist + 'px',
        '--br': (Math.random() * 60 - 30) + 'deg',
        fontSize: (10 + Math.random() * 14) + 'px'
      });
    }
  });

  document.getElementById('tile-flower').addEventListener('click', (e) => {
    for (let i = 0; i < 6; i++){
      setTimeout(() => {
        const rect = e.currentTarget.getBoundingClientRect();
        const node = document.createElement('div');
        node.className = 'bloom-flower';
        node.textContent = '✿';
        node.style.left = (rect.left + rect.width / 2 + (Math.random() * 80 - 40)) + 'px';
        node.style.top = (rect.top + rect.height / 2 + (Math.random() * 40 - 20)) + 'px';
        document.body.appendChild(node);
        setTimeout(() => node.remove(), 1400);
      }, i * 90);
    }
  });

  document.getElementById('tile-butterfly').addEventListener('click', (e) => {
    for (let i = 0; i < 4; i++){
      setTimeout(() => {
        const rect = e.currentTarget.getBoundingClientRect();
        const node = document.createElement('div');
        node.className = 'butterfly-fly';
        node.textContent = '🦋';
        node.style.left = (rect.left + rect.width / 2 + (Math.random() * 40 - 20)) + 'px';
        node.style.top = (rect.top + rect.height / 2) + 'px';
        document.body.appendChild(node);
        setTimeout(() => node.remove(), 3300);
      }, i * 180);
    }
  });

  /* ---------- 8. WHENEVER YOU NEED ME ---------- */
  const moodMessages = {
    'bad-day': "Come here.\nYou don't have to explain the whole day.\nJust breathe for a moment — I'm not going anywhere.",
    'lonely': "You're not as alone as it feels right now.\nI'm right here, even in the quiet.\nStay a little longer with me.",
    'scared': "Come here.\nYou don't have to be brave all the time.\nIf your hand is shaking, I'll hold it.\nIf your heart is heavy, I'll carry it with you.\nYou're never alone while I'm here.",
    'happy': "There it is — that smile.\nTell me everything.\nI want to celebrate every bit of this with you.",
    'miss-you': "I miss you too, more than these words can hold.\nWherever you are, part of me is right there with you."
  };

  const moodButtons = document.querySelectorAll('.mood-btn');
  const moodResponse = document.querySelector('.mood-response-text');
  moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      moodButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      moodResponse.style.animation = 'none';
      void moodResponse.offsetWidth;
      moodResponse.style.animation = '';
      moodResponse.textContent = moodMessages[btn.dataset.mood];
    });
  });

  /* ---------- 9. CONSTELLATION — heart shape (signature) ---------- */
  const svg = document.getElementById('constellation-svg');
  const NS = 'http://www.w3.org/2000/svg';

  // Points tracing a heart silhouette, each tagged with a memory label
  const heartPoints = [
    { x: 300, y: 460, label: 'the day we met' },
    { x: 210, y: 400, label: 'a nervous laugh' },
    { x: 130, y: 320, label: 'late night talks' },
    { x: 100, y: 220, label: 'a promise made' },
    { x: 150, y: 130, label: 'first "I love you"' },
    { x: 240, y: 110, label: 'small arguments' },
    { x: 300, y: 170, label: 'always making up' },
    { x: 360, y: 110, label: 'quiet mornings' },
    { x: 450, y: 130, label: 'held through hard days' },
    { x: 500, y: 220, label: 'still choosing you' },
    { x: 470, y: 320, label: 'every ordinary day' },
    { x: 390, y: 400, label: 'today' },
  ];

  heartPoints.forEach((pt, i) => {
    const next = heartPoints[(i + 1) % heartPoints.length];
    const line = document.createElementNS(NS, 'path');
    line.setAttribute('class', 'const-line');
    line.setAttribute('d', `M${pt.x},${pt.y} L${next.x},${next.y}`);
    line.dataset.index = i;
    svg.appendChild(line);
  });

  heartPoints.forEach((pt, i) => {
    const star = document.createElementNS(NS, 'circle');
    star.setAttribute('class', 'const-star');
    star.setAttribute('cx', pt.x);
    star.setAttribute('cy', pt.y);
    star.setAttribute('r', 5);
    star.dataset.index = i;
    svg.appendChild(star);

    const memory = document.createElementNS(NS, 'text');
    memory.setAttribute('class', 'const-memory');
    memory.setAttribute('x', pt.x + (pt.x > 300 ? 10 : -10));
    memory.setAttribute('y', pt.y - 12);
    memory.setAttribute('text-anchor', pt.x > 300 ? 'start' : 'end');
    memory.textContent = pt.label;
    memory.dataset.index = i;
    svg.appendChild(memory);

    star.addEventListener('click', () => {
      star.classList.add('lit');
      memory.classList.add('shown');
    });
  });

  const storyLabel = document.createElementNS(NS, 'text');
  storyLabel.setAttribute('class', 'const-label');
  storyLabel.setAttribute('x', 300);
  storyLabel.setAttribute('y', 270);
  storyLabel.setAttribute('text-anchor', 'middle');
  storyLabel.textContent = 'Our Story';
  svg.appendChild(storyLabel);

  document.getElementById('our-story-btn').addEventListener('click', () => {
    document.querySelectorAll('.const-line').forEach((line, i) => {
      setTimeout(() => line.classList.add('drawn'), i * 140);
    });
    document.querySelectorAll('.const-star').forEach((star, i) => {
      setTimeout(() => star.classList.add('lit'), i * 140);
    });
    document.querySelectorAll('.const-memory').forEach((m, i) => {
      setTimeout(() => m.classList.add('shown'), i * 140 + 200);
    });
    setTimeout(() => storyLabel.classList.add('shown'), heartPoints.length * 140 + 300);
  });

  /* ---------- 10. FLOATING WISHES ---------- */
  const wishesStage = document.getElementById('wishes-stage');
  const wishTexts = [
    'I choose you.', "I'm proud of you.", 'You are enough.',
    'You are my peace.', "I'll stay.", 'You are home.'
  ];
  function spawnWish(){
    const note = document.createElement('div');
    note.className = 'wish-note';
    note.textContent = wishTexts[Math.floor(Math.random() * wishTexts.length)];
    note.style.left = (5 + Math.random() * 80) + '%';
    note.style.setProperty('--wx', (Math.random() * 60 - 30) + 'px');
    note.style.setProperty('--wr', (Math.random() * 10 - 5) + 'deg');
    note.style.animationDuration = (7 + Math.random() * 5) + 's';
    wishesStage.appendChild(note);
    setTimeout(() => note.remove(), 13000);
  }
  const wishesObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        for (let i = 0; i < 6; i++) setTimeout(spawnWish, i * 900);
        wishesInterval = setInterval(spawnWish, 1600);
      } else if (wishesInterval){
        clearInterval(wishesInterval);
      }
    });
  }, { threshold: .15 });
  let wishesInterval;
  wishesObserver.observe(document.getElementById('wishes'));

  /* ---------- 11. FOREVER BUTTON SEQUENCE ---------- */
  const foreverBtn = document.getElementById('forever-btn');
  const overlay = document.getElementById('forever-overlay');
  const overlayStars = document.querySelector('.overlay-stars');
  const overlayLines = document.querySelectorAll('.overlay-line');
  const overlayClose = document.getElementById('overlay-close');

  for (let i = 0; i < 80; i++){
    const s = document.createElement('div');
    s.style.position = 'absolute';
    s.style.width = s.style.height = (Math.random() * 2 + 1) + 'px';
    s.style.borderRadius = '50%';
    s.style.background = '#FFFBF2';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.opacity = Math.random() * .8 + .2;
    overlayStars.appendChild(s);
  }

  foreverBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    overlayLines.forEach(l => l.classList.remove('shown'));
    overlayLines.forEach((line, i) => {
      setTimeout(() => line.classList.add('shown'), 700 + i * 1400);
    });
  });

  overlayClose.addEventListener('click', () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });

});
