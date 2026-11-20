// Swipeable card rows ([data-carousel]): the arrow buttons scroll by one card and each hides at its end.
// Swipe and keyboard scrolling work without this. Used by the home "What's new" and "News and events" rows.
for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!track || !prev || !next) continue;
  const step = () =>
    ((track.firstElementChild as HTMLElement | null)?.offsetWidth ?? track.clientWidth) +
    parseFloat(getComputedStyle(track).columnGap || '0');
  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  prev.hidden = false;
  next.hidden = false;
  update();
}
