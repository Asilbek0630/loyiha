// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
menuBtn?.addEventListener('click', () => menu.classList.toggle('open'));

// Active link scroll spy
const links = document.querySelectorAll('.navlink');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const spy = () => {
  const y = window.scrollY + 100;
  sections.forEach((sec, i) => {
    if (!sec) return;
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    links[i].classList.toggle('active', y >= top && y < bottom);
  });
};
window.addEventListener('scroll', spy); spy();

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Back to top button
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    toTop.classList.add('visible');
  } else {
    toTop.classList.remove('visible');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Fake form submission
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  msg.textContent = `Rahmat, ${data.name || 'do‘st'}! Xabaringiz qabul qilindi.`;
  msg.classList.remove('hidden');
  form.reset();
});
