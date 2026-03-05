/* =======================================================
   MotoElite — script.js  (Complete Rebuild)
   ======================================================= */
'use strict';

/* ──────────────────────────────────────
   LOADER
────────────────────────────────────── */
(function runLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  const pct = document.getElementById('loaderPct');
  let val = 0;
  const iv = setInterval(() => {
    val += Math.random() * 14 + 3;
    if (val >= 100) {
      val = 100;
      clearInterval(iv);
      fill.style.width = '100%';
      pct.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('out');
        afterLoad();
      }, 500);
    }
    fill.style.width = val + '%';
    pct.textContent = Math.floor(val) + '%';
  }, 55);
})();

function afterLoad() {
  initCursor();
  initNav();
  initHamburger();
  initCanvas();
  initScrollReveal();
  initParallaxVideo();
  initCounters();
  initFilters();
  initSlider();
  initFAQ();
  initForm();
  initBTT();
  initRipple();
  // initSplitHeadings() — disabled (text transitions removed per user request)
  initVideoFallback();
  initCinematicLetterbox();
}

/* ──────────────────────────────────────
   VIDEO FALLBACK — try next <source> on error
────────────────────────────────────── */
function initVideoFallback() {
  document.querySelectorAll('video').forEach(vid => {
    // Helper: load next source when current one fails
    vid.addEventListener('error', function tryNext() {
      const sources = [...vid.querySelectorAll('source')];
      const current = sources.find(s => s.src === vid.currentSrc || vid.currentSrc.includes(s.getAttribute('src')));
      const idx = sources.indexOf(current);
      if (idx >= 0 && idx < sources.length - 1) {
        vid.src = sources[idx + 1].getAttribute('src');
        vid.load();
        vid.play().catch(() => { });
      }
    }, true);

    // Force play (browsers may block autoplay)
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked — wait for first user interaction
        const unlock = () => { vid.play().catch(() => { }); document.removeEventListener('click', unlock); };
        document.addEventListener('click', unlock, { once: true });
      });
    }
  });
}

/* ──────────────────────────────────────
   CINEMATIC LETTERBOX REVEAL (hero)
   Black bars slide in from top & bottom,
   then retract after 1.5 s to reveal the video
────────────────────────────────────── */
function initCinematicLetterbox() {
  const top = document.querySelector('.hero-letterbox-top');
  const bot = document.querySelector('.hero-letterbox-bot');
  if (!top || !bot) return;

  // Animate bars IN immediately (cinematic open)
  requestAnimationFrame(() => {
    top.style.height = '8vh';
    bot.style.height = '8vh';
  });

  // Retract them after 2s — reveal the full cinematic frame
  setTimeout(() => {
    top.style.height = '0';
    bot.style.height = '0';
  }, 2000);

  // After retraction keep a subtle 3vh bar permanently for film look
  setTimeout(() => {
    top.style.height = '3vh';
    bot.style.height = '3vh';
    top.style.background = 'linear-gradient(to bottom, #000, transparent)';
    bot.style.background = 'linear-gradient(to top,   #000, transparent)';
  }, 3500);
}

/* ──────────────────────────────────────
   CUSTOM CURSOR (dual dot + follower)
────────────────────────────────────── */
function initCursor() {
  const dot = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  (function tick() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(tick);
  })();
}

/* ──────────────────────────────────────
   NAV — scroll-aware + active link
────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('navbar');
  const nls = document.querySelectorAll('.nl');
  const sections = ['hero', 'fleet', 'about', 'testimonials', 'contact'];

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 70);
        // Active link
        const sy = window.scrollY + 140;
        let cur = sections[0];
        sections.forEach(id => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= sy) cur = id;
        });
        nls.forEach(a => {
          a.classList.remove('active');
          const h = a.getAttribute('href').replace('#', '');
          if (h === cur || (cur === 'hero' && h === '')) a.classList.add('active');
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ──────────────────────────────────────
   HAMBURGER
────────────────────────────────────── */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const close = document.getElementById('mobClose');
  const links = menu.querySelectorAll('.mob-link');

  const toggle = open => {
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
  };

  btn.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  close.addEventListener('click', () => toggle(false));
  links.forEach(l => l.addEventListener('click', () => toggle(false)));
}

/* ──────────────────────────────────────
   CANVAS PARTICLES (hero)
────────────────────────────────────── */
function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.3,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    a: Math.random(),
    col: Math.random() > 0.5 ? '91,143,255' : '168,85,247'
  }));

  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.col},${p.a * 0.5})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

/* ──────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.scroll-reveal,.scroll-reveal-left,.scroll-reveal-right'
  );

  const obs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger children in grids
        if (entry.target.closest('.bikes-grid, .steps, .brands-grid')) {
          const siblings = [...entry.target.parentElement.querySelectorAll(
            '.scroll-reveal,.scroll-reveal-left,.scroll-reveal-right'
          )];
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (idx * 0.08) + 's';
        }
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  targets.forEach(t => obs.observe(t));
}

/* ──────────────────────────────────────
   PARALLAX VIDEO (vid-showcase bg)
────────────────────────────────────── */
function initParallaxVideo() {
  const wrap = document.getElementById('vshBg');
  if (!wrap) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const section = document.getElementById('vidShowcase');
        if (!section) { ticking = false; return; }
        const rect = section.getBoundingClientRect();
        const progress = -rect.top / (section.offsetHeight + window.innerHeight);
        wrap.style.transform = `translateY(${progress * 30}%)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ──────────────────────────────────────
   SPLIT HEADINGS — word-by-word reveal
────────────────────────────────────── */
function initSplitHeadings() {
  document.querySelectorAll('.split-heading').forEach(el => {
    // Skip hero title (already animated with CSS)
    if (el.closest('.hero')) return;

    // Save innerHTML to preserve spans (gradient-text etc)
    const raw = el.innerHTML;
    // Re-wrap each text node word-by-word
    el.innerHTML = wrapWords(raw);
    el.classList.add('split-initialized');
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const words = entry.target.querySelectorAll('.word');
        words.forEach((w, i) => {
          w.style.transition = `opacity 0.6s ease ${i * 0.06}s, transform 0.65s cubic-bezier(0.25,0.8,0.25,1) ${i * 0.06}s`;
          w.style.opacity = '1';
          w.style.transform = 'translateY(0)';
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.split-initialized').forEach(el => {
    el.querySelectorAll('.word').forEach(w => {
      w.style.opacity = '0';
      w.style.transform = 'translateY(30px)';
      w.style.display = 'inline-block';
    });
    obs.observe(el);
  });
}

function wrapWords(html) {
  // Extract text nodes and wrap words, preserving HTML tags
  return html.replace(/(<[^>]+>)|([^<>]+)/g, (match, tag, text) => {
    if (tag) return tag;
    return text.replace(/\S+/g, w => `<span class="word">${w}</span>`);
  });
}

/* ──────────────────────────────────────
   COUNTER ANIMATION
────────────────────────────────────── */
function initCounters() {
  const els = document.querySelectorAll('.sn');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur = 2200;
      const start = performance.now();
      const step = ts => {
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
}

/* ──────────────────────────────────────
   FLEET FILTER TABS
────────────────────────────────────── */
function initFilters() {
  const tabs = document.querySelectorAll('.ftab');
  const cards = document.querySelectorAll('.bcard');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const f = tab.dataset.filter;

      let i = 0;
      cards.forEach(card => {
        const show = f === 'all' || card.dataset.cat === f;
        if (show) {
          card.classList.remove('hidden');
          card.style.animationDelay = (i++ * 0.06) + 's';
          card.style.animation = 'none';
          void card.offsetWidth; // reflow
          card.style.animation = 'cardIn 0.45s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ──────────────────────────────────────
   RIPPLE EFFECT ON BIKE CARDS
────────────────────────────────────── */
function initRipple() {
  document.querySelectorAll('.bcard').forEach(card => {
    const rpl = card.querySelector('.bcard-rpl');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      rpl.style.setProperty('--rx', x + '%');
      rpl.style.setProperty('--ry', y + '%');
    });
  });
}

/* ──────────────────────────────────────
   TESTIMONIAL SLIDER
────────────────────────────────────── */
function initSlider() {
  const track = document.getElementById('tslTrack');
  const dotsWrap = document.getElementById('tDots');
  const prev = document.getElementById('tPrev');
  const next = document.getElementById('tNext');
  if (!track) return;

  const slides = track.querySelectorAll('.tc');
  let cur = 0, auto;

  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'tdot' + (i === 0 ? ' on' : '');
    d.setAttribute('aria-label', `Slide ${i + 1}`);
    d.addEventListener('click', () => go(i));
    dotsWrap.appendChild(d);
  });

  function go(idx) {
    cur = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dotsWrap.querySelectorAll('.tdot').forEach((d, i) => d.classList.toggle('on', i === cur));
    resetAuto();
  }

  function resetAuto() {
    clearInterval(auto);
    auto = setInterval(() => go(cur + 1), 5500);
  }

  prev.addEventListener('click', () => go(cur - 1));
  next.addEventListener('click', () => go(cur + 1));

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(dx < 0 ? cur + 1 : cur - 1);
  });

  resetAuto();
}

/* ──────────────────────────────────────
   FAQ ACCORDION
────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq').forEach(item => {
    const btn = item.querySelector('.fq');
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq').forEach(f => {
        f.classList.remove('open');
        f.querySelector('.fq').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ──────────────────────────────────────
   CONTACT FORM
────────────────────────────────────── */
function initForm() {
  const form = document.getElementById('contactForm');
  const sbtn = document.getElementById('submitBtn');
  const succ = document.getElementById('fSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    sbtn.textContent = 'Sending…';
    sbtn.disabled = true;

    setTimeout(() => {
      sbtn.style.display = 'none';
      succ.style.display = 'block';
      form.reset();
      setTimeout(() => {
        sbtn.style.display = '';
        sbtn.textContent = 'Book Test Ride →';
        sbtn.disabled = false;
        succ.style.display = 'none';
      }, 5000);
    }, 1600);
  });
}

/* ──────────────────────────────────────
   BACK TO TOP
────────────────────────────────────── */
function initBTT() {
  const btn = document.getElementById('btt');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 450);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ──────────────────────────────────────
   SMOOTH ANCHOR SCROLL
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('navbar').offsetHeight;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });
});

/* ──────────────────────────────────────
   DYNAMIC CSS KEYFRAME for filter cards
────────────────────────────────────── */
const dynStyle = document.createElement('style');
dynStyle.textContent = `
@keyframes cardIn {
  from { opacity:0; transform:translateY(24px) scale(0.97); }
  to   { opacity:1; transform:none; }
}
`;
document.head.appendChild(dynStyle);
