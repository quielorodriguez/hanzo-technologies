// Hanzo Technologies — the only script on the site.
// Adds Previous/Next buttons and arrow keys to the screen rail. The rail
// still scrolls by touch and trackpad if this file never loads.
{
  for (const box of document.querySelectorAll('[data-rail]')) {
    const rail = box.querySelector('.rail');
    const prev = box.querySelector('[data-prev]');
    const next = box.querySelector('[data-next]');
    const nav = box.querySelector('.railnav');
    if (!rail || !prev || !next) continue;
    if (nav) nav.classList.remove('noscript-hide');

    const step = () => {
      const item = rail.querySelector('figure');
      return item ? item.getBoundingClientRect().width + 32 : rail.clientWidth * 0.8;
    };
    const update = () => {
      if (nav) nav.hidden = rail.scrollWidth <= rail.clientWidth + 4;
      prev.disabled = rail.scrollLeft < 4;
      next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    };
    const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: smooth }));
    next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: smooth }));
    rail.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}
