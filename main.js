// ── NAV: add glass blur when scrolled ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── HERO HEADLINE: cinematic line-by-line reveal ──
document.querySelectorAll('.hero-headline .line-inner').forEach((el, i) => {
  setTimeout(() => el.classList.add('animate'), 400 + i * 160);
});

// ── SCROLL REVEAL: IntersectionObserver for all .reveal elements ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));