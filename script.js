const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const themeToggle = document.getElementById('theme-toggle');
const revealElements = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const formNote = document.getElementById('form-note');
const yearEl = document.getElementById('year');

// Keep footer year current.
yearEl.textContent = new Date().getFullYear();

// Mobile menu toggle.
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  navMenu.classList.toggle('open');
});

// Close mobile menu after clicking any nav link.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Dark mode: persist user preference.
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const mode = body.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', mode);
});

// Section reveal animation on scroll.
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// Frontend-only form behavior.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  formNote.textContent = 'Thank you. Your message has been captured (demo mode).';
  form.reset();
});
