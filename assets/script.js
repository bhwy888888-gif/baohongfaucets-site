const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const slides = Array.from(document.querySelectorAll('.hero-bg'));
const dots = Array.from(document.querySelectorAll('[data-dots] button'));
const title = document.querySelector('[data-slide-title]');
const text = document.querySelector('[data-slide-text]');
const count = document.querySelector('[data-slide-count]');
const copy = document.querySelector('.hero-copy');
const slideData = [
  ['The Beauty of<br>Flowing Water', 'Premium faucets, shower sets and angle valves prepared for global importers, distributors and project buyers.'],
  ['Designed for<br>Everyday Living', 'Modern faucet selections for wholesale channels, retail stores and project supply requirements.'],
  ['Details Make<br>the Difference', 'Angle valves and water-control fittings presented with clean technical detail and fast RFQ access.']
];
let current = 0;
let timer;

function setHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 60);
}

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  if (title && text && count) {
    title.innerHTML = slideData[current][0];
    text.textContent = slideData[current][1];
    count.textContent = `0${current + 1} / 03`;
  }
  if (copy) {
    copy.classList.remove('in');
    void copy.offsetWidth;
    copy.classList.add('in');
  }
}

function restartTimer() {
  window.clearInterval(timer);
  timer = window.setInterval(() => showSlide(current + 1), 6200);
}

window.addEventListener('scroll', setHeader, { passive: true });
setHeader();

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

document.querySelector('[data-next]')?.addEventListener('click', () => {
  showSlide(current + 1);
  restartTimer();
});
document.querySelector('[data-prev]')?.addEventListener('click', () => {
  showSlide(current - 1);
  restartTimer();
});
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
    restartTimer();
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
showSlide(0);
restartTimer();
