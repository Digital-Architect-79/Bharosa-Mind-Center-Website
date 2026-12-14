// Photo viewer for [data-lightbox] links (components/ui/LightboxPhoto.astro): opens the larger photo in the page's
// <dialog data-lightbox-dialog>, with previous and next inside the link's [data-lightbox-group], the arrow keys and a
// swipe. Esc closes it (native <dialog>), and focus returns to the photo that opened it.
// Without JavaScript each link simply opens the larger photo.
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
const caption = dialog?.querySelector<HTMLElement>('[data-lightbox-caption]');
const count = dialog?.querySelector<HTMLElement>('[data-lightbox-count]');
const stage = dialog?.querySelector<HTMLElement>('[data-lightbox-stage]');
const prev = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
const next = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-next]');
const closeButton = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-close]');

if (dialog && caption && count && stage && prev && next && closeButton) {
  const img = document.createElement('img');
  img.decoding = 'async';
  img.className = 'block max-h-full w-auto max-w-full rounded-lg object-contain';
  stage.insertBefore(img, next);
  let group: HTMLAnchorElement[] = [];
  let index = 0;
  let opener: HTMLAnchorElement | null = null;
  let touchX: number | null = null;

  const show = (i: number) => {
    index = (i + group.length) % group.length;
    const link = group[index];
    if (!link) return;
    img.width = Number(link.dataset.w) || 0;
    img.height = Number(link.dataset.h) || 0;
    img.src = link.href;
    img.alt = link.dataset.alt ?? '';
    caption.textContent = link.dataset.caption ?? '';
    count.textContent = group.length > 1 ? `${index + 1} of ${group.length}` : '';
    prev.hidden = next.hidden = group.length < 2;
  };

  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-lightbox]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const root = link.closest('[data-lightbox-group]') ?? document;
    group = [...root.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]')];
    opener = link;
    show(group.indexOf(link));
    dialog.showModal();
    closeButton.focus();
  });

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && group.length > 1) show(index - 1);
    else if (e.key === 'ArrowRight' && group.length > 1) show(index + 1);
  });
  // A tap on the dark area around the photo closes the viewer.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target === stage) dialog.close();
  });
  stage.addEventListener('touchstart', (e) => { touchX = e.touches[0]?.clientX ?? null; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0]?.clientX;
    if (touchX !== null && endX !== undefined && group.length > 1 && Math.abs(endX - touchX) > 50) show(endX < touchX ? index + 1 : index - 1);
    touchX = null;
  }, { passive: true });
  dialog.addEventListener('close', () => {
    img.removeAttribute('src');
    opener?.focus();
  });
}

export {};
