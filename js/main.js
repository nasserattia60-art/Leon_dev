const menuIcon = document.querySelector('.header .links .icon');
const menuUl = document.querySelector('.header .links ul');
const prefersReducedMotion = Boolean(window.prefersReducedMotion);

const initReveal = (selectors) => {
  const items = document.querySelectorAll(selectors);
  items.forEach((item) => item.classList.add('reveal-on-scroll'));
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach((item) => observer.observe(item));
};

if (menuIcon && menuUl) {
  menuIcon.setAttribute('aria-expanded', 'false');
  const closeMenu = () => {
    menuUl.classList.remove('open');
    menuIcon.setAttribute('aria-expanded', 'false');
  };
  menuIcon.addEventListener('click', () => {
    const expanded = menuIcon.getAttribute('aria-expanded') === 'true';
    menuUl.classList.toggle('open');
    menuIcon.setAttribute('aria-expanded', String(!expanded));
  });
  document.addEventListener('click', (event) => {
    if (!menuUl.contains(event.target) && !menuIcon.contains(event.target)) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

// Smooth Scrolling for Anchor Links
const smoothLinks = document.querySelectorAll('.links a[href^="#"], .intro-text a[href^="#"]');
smoothLinks.forEach((anchor) => {
  anchor.addEventListener('click', function (event) {
    event.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (menuUl && menuUl.classList.contains('open')) {
        menuUl.classList.remove('open');
        menuIcon?.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Loading Animation
const body = document.body;
body.style.opacity = '0';
body.style.transition = 'opacity 0.5s ease-in-out';

const reveal = () => {
  body.style.opacity = '1';
};

const createLoader = () => {
  const loader = document.createElement('div');
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #333;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    opacity: 1;
    transition: opacity 0.5s ease-out;
  `;
  loader.innerHTML = '<div style="color: white; font-size: 2rem;">Loading...</div>';
  return loader;
};

if (prefersReducedMotion) {
  reveal();
} else {
  window.addEventListener('load', () => {
    const loader = createLoader();
    body.appendChild(loader);
    setTimeout(() => {
      loader.style.opacity = '0';
      reveal();
      setTimeout(() => loader.remove(), 500);
    }, 1000);
  });
}

initReveal('.features .feat, .services .srv, .portfolio .card, .about .about-content > *, .contact .info');
