// ── FAQ ACCORDION ──
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.chevron').textContent = '∨';
  });

  // Open clicked if it was closed
  if (!isOpen) {
    item.classList.add('open');
    el.querySelector('.chevron').textContent = '∧';
  }
}

// ── SMOOTH NAV SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── NAV ACTIVE HIGHLIGHT ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#5b3ff8';
    }
  });
});

// ── COUNTER ANIMATION FOR METRICS ──
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = start.toLocaleString() + suffix;
  }, 16);
}

// Trigger counter when metrics section is visible
const metricsSection = document.getElementById('metrics');
let countersStarted = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      const nums = document.querySelectorAll('.metric-num');
      const data = [
        { value: 75, suffix: '%' },
        { value: 4000, suffix: '+' },
        { value: 50, suffix: '+' }
      ];
      nums.forEach((el, i) => {
        animateCounter(el, data[i].value, data[i].suffix);
      });
    }
  });
}, { threshold: 0.4 });

if (metricsSection) observer.observe(metricsSection);

// ── PAUSE SCROLL ANIMATION ON HOVER ──
const track = document.querySelector('.cards-track');
if (track) {
  track.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  track.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
}

















window.addEventListener('scroll', function() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});