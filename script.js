/* =========================================================
   Anshul Sonpure — Portfolio Script
   ========================================================= */

/* ─── NAV: Scroll + Hamburger ─────────────────────────── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  triggerBarsOnScroll();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


/* ─── SMOOTH ACTIVE SECTION HIGHLIGHT ─────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observerNav.observe(s));


/* ─── REVEAL ON SCROLL ─────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


/* ─── ANIMATED COUNTER ─────────────────────────────────── */
const statNums = document.querySelectorAll('.stat-num');
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  statNums.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 35);
  });
}

const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) startCounters();
}, { threshold: 0.5 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);


/* ─── SKILL BAR ANIMATION ──────────────────────────────── */
const barFills = document.querySelectorAll('.bar-fill');
let barsAnimated = false;

function triggerBarsOnScroll() {
  if (barsAnimated) return;
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    barsAnimated = true;
    barFills.forEach(bar => {
      const width = bar.dataset.width;
      setTimeout(() => {
        bar.style.width = width + '%';
      }, 200);
    });
  }
}


/* ─── TERMINAL ANIMATION ───────────────────────────────── */
const terminalBody = document.getElementById('terminal-body');

const terminalLines = [
  { text: '$ ./test_runner.sh --env=prod', cls: 't-cyan', delay: 0 },
  { text: '', delay: 200 },
  { text: '> Initializing test suite...', cls: 't-muted', delay: 400 },
  { text: '> Loading config: selenium.xml', cls: 't-muted', delay: 700 },
  { text: '', delay: 900 },
  { text: '  ✔ WebDriver initialized', cls: 't-green', delay: 1100 },
  { text: '  ✔ API endpoints registered', cls: 't-green', delay: 1400 },
  { text: '  ✔ Test data loaded from Excel', cls: 't-green', delay: 1700 },
  { text: '', delay: 1900 },
  { text: '> Running: LoginSuite [23 tests]', cls: 't-amber', delay: 2100 },
  { text: '  ✔ TC_001 — Login valid user', cls: 't-green', delay: 2400 },
  { text: '  ✔ TC_002 — Login invalid creds', cls: 't-green', delay: 2650 },
  { text: '  ✔ TC_003 — Session expiry', cls: 't-green', delay: 2900 },
  { text: '  ✘ TC_007 — 2FA bypass [CAUGHT]', cls: 't-red', delay: 3150 },
  { text: '', delay: 3350 },
  { text: '> Running: APISuite [41 tests]', cls: 't-amber', delay: 3550 },
  { text: '  ✔ GET /users 200 OK', cls: 't-green', delay: 3750 },
  { text: '  ✔ POST /orders 201 Created', cls: 't-green', delay: 3950 },
  { text: '  ✔ DELETE /session 204 OK', cls: 't-green', delay: 4150 },
  { text: '', delay: 4350 },
  { text: '─────────────────────────────', cls: 't-muted', delay: 4500 },
  { text: '  PASSED: 63  FAILED: 1  SKIP: 0', cls: 't-cyan', delay: 4700 },
  { text: '  Coverage: 94.2%  Time: 4m 38s', cls: 't-cyan', delay: 4900 },
  { text: '─────────────────────────────', cls: 't-muted', delay: 5000 },
  { text: '', delay: 5100 },
  { text: '> Report generated: extent_report.html', cls: 't-green', delay: 5200 },
  { text: '$ _', cls: 't-cyan', delay: 5500 },
];

function runTerminal() {
  if (!terminalBody) return;

  terminalLines.forEach(({ text, cls, delay }) => {
    setTimeout(() => {
      const line = document.createElement('div');
      if (cls) line.className = cls;

      if (text === '$ _') {
        // Blinking cursor line
        line.innerHTML = '<span>$ </span><span class="t-cursor"></span>';
      } else {
        line.textContent = text;
      }

      terminalBody.appendChild(line);
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }, delay);
  });
}

// Start terminal after hero animations
setTimeout(runTerminal, 800);


/* ─── ACTIVE NAV LINK STYLE ────────────────────────────── */
const styleTag = document.createElement('style');
styleTag.textContent = `
  .nav-links a.active {
    color: var(--accent) !important;
  }
  .nav-links a.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(styleTag);


/* ─── PARALLAX HERO GLOW ───────────────────────────────── */
const heroGlow = document.querySelector('.hero-glow');
document.addEventListener('mousemove', (e) => {
  if (!heroGlow) return;
  const x = (e.clientX / window.innerWidth) * 40 - 20;
  const y = (e.clientY / window.innerHeight) * 40 - 20;
  heroGlow.style.transform = `translate(${x}px, ${y}px)`;
});


/* ─── SKILL TAG HOVER RIPPLE ───────────────────────────── */
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute; border-radius: 50%;
      background: rgba(0,229,255,0.3);
      width: 80px; height: 80px;
      top: ${e.offsetY - 40}px; left: ${e.offsetX - 40}px;
      transform: scale(0); animation: rippleOut 0.5s ease-out forwards;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleOut {
    to { transform: scale(3); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


/* ─── TYPING CURSOR FOR HERO TAGLINE ───────────────────── */
// On page load, already animated via CSS, no extra needed

/* ─── SCROLL TO TOP BUTTON ─────────────────────────────── */
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '↑';
scrollBtn.setAttribute('aria-label', 'Scroll to top');
scrollBtn.style.cssText = `
  position: fixed; bottom: 2rem; right: 2rem; z-index: 99;
  width: 44px; height: 44px;
  background: var(--accent-dim);
  border: 1px solid var(--accent);
  border-radius: 50%;
  color: var(--accent);
  font-size: 1.2rem;
  cursor: pointer;
  opacity: 0; pointer-events: none;
  transition: opacity 0.3s, transform 0.3s;
  display: flex; align-items: center; justify-content: center;
`;
document.body.appendChild(scrollBtn);

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  const show = window.scrollY > 400;
  scrollBtn.style.opacity = show ? '1' : '0';
  scrollBtn.style.pointerEvents = show ? 'auto' : 'none';
});
