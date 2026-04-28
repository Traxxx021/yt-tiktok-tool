const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

const reveals = document.querySelectorAll('[data-reveal]');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: 'translateY(18px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 700, easing: 'cubic-bezier(.2,.65,.2,1)', fill: 'forwards' }
      );
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((r) => {
  r.style.opacity = '0';
  io.observe(r);
});
