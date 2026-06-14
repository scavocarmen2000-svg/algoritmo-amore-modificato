const nav = document.querySelector('.navbar');
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const menuClose = document.querySelector('.menu-close');

window.addEventListener('scroll', () => {
  nav?.classList.toggle('is-scrolled', window.scrollY > 20);
});

const openMenu = () => {
  navLinks?.classList.add('open');
  document.body.classList.add('menu-open');
  menuBtn?.setAttribute('aria-expanded', 'true');
  navLinks?.setAttribute('aria-hidden', 'false');
  
};

const closeMenu = () => {
  navLinks?.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuBtn?.setAttribute('aria-expanded', 'false');
  navLinks?.setAttribute('aria-hidden', 'true');
  
};

menuBtn?.addEventListener('click', () => {
  navLinks?.classList.contains('open') ? closeMenu() : openMenu();
});

menuClose?.addEventListener('click', closeMenu);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value.toLocaleString('it-IT') + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.4 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.bar-fill').forEach(fill => {
      fill.style.width = fill.dataset.width || '0%';
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.35 });

document.querySelectorAll('.chart').forEach(el => barObserver.observe(el));

// Carousel pagina "Com'è cambiato l'amore"
document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.love-slide'));
  const dots = Array.from(carousel.querySelectorAll('.carousel-dots button'));
  const prev = carousel.querySelector('.carousel-arrow.prev');
  const next = carousel.querySelector('.carousel-arrow.next');
  let index = 0;
  let timer;

  const showSlide = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };

  const start = () => {
    timer = setInterval(() => showSlide(index + 1), 5000);
  };
  const restart = () => {
    clearInterval(timer);
    start();
  };

  prev?.addEventListener('click', () => { showSlide(index - 1); restart(); });
  next?.addEventListener('click', () => { showSlide(index + 1); restart(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); restart(); }));

  let startX = 0;
  carousel.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, { passive:true });
  carousel.addEventListener('touchend', event => {
    const diff = startX - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      showSlide(index + (diff > 0 ? 1 : -1));
      restart();
    }
  }, { passive:true });

  start();
});


// Card interamente cliccabili e accessibili da tastiera
// Qualsiasi .card che contiene un link porta alla destinazione del link con un solo clic.
document.querySelectorAll('.card').forEach(card => {
  const link = card.matches('a[href]') ? card : card.querySelector('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (!href || href === '#') return;

  card.classList.add('is-clickable');
  if (!card.matches('a[href]')) {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');
  }
  card.setAttribute('aria-label', link.textContent.trim() || 'Apri pagina collegata');

  const openLink = () => {
    const target = link.getAttribute('target');
    if (target === '_blank') {
      window.open(link.href, '_blank', 'noopener');
    } else {
      window.location.href = link.href;
    }
  };

  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    openLink();
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLink();
    }
  });
});

// Ricerca semplice interna: orienta l'utente verso la pagina più pertinente.
document.querySelectorAll('[data-site-search]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const query = (new FormData(form).get('q') || '').toString().toLowerCase().trim();
    if (!query) return;
    const routes = [
      { keys:['ghosting','ansia','autostima','burnout','psicologici','rifiuto','dopamina'], url:'effetti-psicologici.html' },
      { keys:['swipe','amore','oggi','dating','algoritmo','scelta','relazioni'], url:'cambiato-amore.html' },
      { keys:['glossario','parole','termini','catfishing','match'], url:'glossario.html' },
      { keys:['faq','domande','privacy','sicurezza'], url:'faq.html' },
      { keys:['contatti','mappa','info','progetto'], url:'info.html' }
    ];
    const match = routes.find(route => route.keys.some(key => query.includes(key)));
    window.location.href = match ? match.url : 'mappa-del-sito.html';
  });
});
