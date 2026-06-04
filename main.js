// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== SMOOTH ACTIVE LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function highlightNav() {
  let scrollY = window.scrollY + 120;
  sections.forEach(section => {
    if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
      navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + section.id) a.classList.add('active');
      });
    }
  });
}
window.addEventListener('scroll', highlightNav);

// ===== SCROLL REVEAL (Intersection Observer) =====
const revealEls = document.querySelectorAll('.card, .impacto-item, .recurso-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 0.07}s`;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// add "revealed" class effect
const style = document.createElement('style');
style.textContent = `.revealed { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ===== CTA SUBSCRIBE MOCK =====
const ctaBtn = document.querySelector('.cta-form .btn');
const ctaInput = document.querySelector('.cta-input');

if (ctaBtn && ctaInput) {
  ctaBtn.addEventListener('click', () => {
    const email = ctaInput.value.trim();
    if (!email || !email.includes('@')) {
      ctaInput.style.borderColor = '#e74c3c';
      ctaInput.placeholder = 'Ingresa un correo válido';
      setTimeout(() => { ctaInput.style.borderColor = ''; }, 2000);
      return;
    }
    ctaBtn.textContent = '✓ ¡Suscrito!';
    ctaBtn.style.background = '#27ae60';
    ctaInput.value = '';
    ctaInput.placeholder = 'tucorreo@ejemplo.com';
    setTimeout(() => { ctaBtn.textContent = 'Suscribirme'; ctaBtn.style.background = ''; }, 3500);
  });
}
