const restaurantHeader = document.querySelector('.restaurant-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
const heroImage = document.querySelector('.hero-image');

const setMenu = (open) => {
  document.body.classList.toggle('menu-open', open);
  if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
  if (mobileMenu) mobileMenu.setAttribute('aria-hidden', String(!open));
};

if (menuToggle) {
  menuToggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
}
mobileMenuLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

/* header scrolled visual */
const setHeaderState = () => {
  if (!restaurantHeader) return;
  restaurantHeader.classList.toggle('is-scrolled', window.scrollY > 34);
};
setHeaderState();

/* combine header scrolled + parallax + hide-on-scroll */
let lastScrollY = window.scrollY;
let ticking = false;

function onScrollFrame() {
  const y = window.scrollY;
  setHeaderState();

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduced) {
    // subtle parallax hero image for depth without feeling distracting
    if (heroImage) {
      const parallax = Math.round(y * 0.06);
      heroImage.style.transform = `translateY(${parallax}px) scale(1.04)`;
    }

    // hide header when scrolling down, reveal when scrolling up
    if (restaurantHeader) {
      if (y > lastScrollY && y > 120) {
        restaurantHeader.classList.add('is-hidden');
      } else {
        restaurantHeader.classList.remove('is-hidden');
      }
    }
  }

  lastScrollY = y;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(onScrollFrame);
    ticking = true;
  }
}, { passive: true });

/* reveal on intersection */
const revealItems = document.querySelectorAll('.reveal, .image-reveal');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

