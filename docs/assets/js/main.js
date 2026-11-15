(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const progress = document.querySelector('.progress span');
  const parallax = [...document.querySelectorAll('[data-depth]')];
  const glow = document.querySelector('.cursor-glow');
  let ticking = false;

  function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }

  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  function renderScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (!reduced.matches) {
      parallax.forEach(element => {
        const rect = element.closest('.chapter').getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          const depth = Number(element.dataset.depth || 0);
          element.style.transform = `translate3d(0, ${rect.top * depth}px, 0)`;
        }
      });
    }
    ticking = false;
  }
  function requestRender() {
    if (!ticking) { requestAnimationFrame(renderScroll); ticking = true; }
  }
  addEventListener('scroll', requestRender, { passive: true });
  addEventListener('resize', requestRender, { passive: true });
  renderScroll();

  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
  }

  const launchDemo = document.querySelector('.launch-demo');
  if (launchDemo) launchDemo.addEventListener('click', () => {
    const screen = document.querySelector('.stage-screen');
    const frame = screen?.querySelector('iframe');
    if (!screen || !frame) return;
    if (frame.dataset.src) { frame.src = frame.dataset.src; delete frame.dataset.src; }
    screen.classList.add('active');
    frame.focus();
  });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced.matches) {
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2, glowX = mouseX, glowY = mouseY;
    addEventListener('pointermove', event => { mouseX = event.clientX; mouseY = event.clientY; }, { passive: true });
    const moveGlow = () => {
      glowX += (mouseX - glowX) * 0.1; glowY += (mouseY - glowY) * 0.1;
      glow.style.transform = `translate3d(${glowX - 120}px, ${glowY - 120}px, 0)`;
      requestAnimationFrame(moveGlow);
    };
    requestAnimationFrame(moveGlow);
  }
})();
