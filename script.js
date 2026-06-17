// ===== TYPING EFFECT =====
const roles = ['Desarrollador Web', 'Frontend Developer', 'UI Enthusiast', 'JavaScript Lover'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = roles[roleIndex];
  if (!deleting) {
    typingEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ===== PROJECTS DATA =====
const projects = [
  {
    emoji: '🌦️',
    bg: 'linear-gradient(135deg,#1a1a3e,#2d2d6b)',
    title: 'App del Clima',
    desc: 'Consulta el clima en tiempo real usando la API de OpenWeatherMap con búsqueda por ciudad.',
    tags: ['JavaScript', 'API REST', 'CSS'],
    demo: '#',
    code: '#',
  },
  {
    emoji: '✅',
    bg: 'linear-gradient(135deg,#1a3e1a,#2d6b2d)',
    title: 'Task Manager',
    desc: 'Gestor de tareas con drag & drop, filtros y persistencia en localStorage.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: '#',
    code: '#',
  },
  {
    emoji: '🎵',
    bg: 'linear-gradient(135deg,#3e1a2d,#6b2d50)',
    title: 'Music Player',
    desc: 'Reproductor de música con visualizador de ondas usando la Web Audio API.',
    tags: ['JavaScript', 'Web Audio', 'Canvas'],
    demo: '#',
    code: '#',
  },
  {
    emoji: '🛒',
    bg: 'linear-gradient(135deg,#3e2d1a,#6b4a2d)',
    title: 'E-Commerce UI',
    desc: 'Interfaz de tienda en línea con carrito, filtros y animaciones fluidas.',
    tags: ['HTML', 'CSS Grid', 'JS'],
    demo: '#',
    code: '#',
  },
  {
    emoji: '📊',
    bg: 'linear-gradient(135deg,#1a2d3e,#2d4a6b)',
    title: 'Dashboard Stats',
    desc: 'Panel de estadísticas con gráficas generadas con Canvas y datos simulados.',
    tags: ['JavaScript', 'Canvas', 'Fetch'],
    demo: '#',
    code: '#',
  },
  {
    emoji: '🎮',
    bg: 'linear-gradient(135deg,#2d1a3e,#50286b)',
    title: 'Snake Game',
    desc: 'Clásico juego de la serpiente implementado con Canvas y teclado.',
    tags: ['JavaScript', 'Canvas', 'Game'],
    demo: '#',
    code: '#',
  },
];

const grid = document.getElementById('projectsGrid');

projects.forEach(p => {
  grid.innerHTML += `
    <div class="project-card">
      <div class="project-thumb" style="background:${p.bg}">${p.emoji}</div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${p.demo}">Demo ↗</a>
          <a href="${p.code}">Código</a>
        </div>
      </div>
    </div>`;
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Enviando...';
  // Simula envío
  setTimeout(() => {
    status.textContent = '¡Mensaje enviado! Te responderé pronto.';
    status.style.color = '#6c63ff';
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Enviar mensaje';
    setTimeout(() => (status.textContent = ''), 4000);
  }, 1500);
});

// ===== NAVBAR TOGGLE (MOBILE) =====
const toggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => navLinks.classList.toggle('open'));

navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  }),
  { threshold: 0.1 }
);

document.querySelectorAll('.skill-card, .project-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
