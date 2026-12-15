/**
 * Call-back pop-up and corner card (components/contact/CallbackDialog.astro, CallbackCard.astro).
 *
 * Kept in the browser for this visit only (sessionStorage, deleted when the tab closes; privacy notice, "Technical
 * data"): when the visit began, and whether the card has had its one chance. Nothing here is sent anywhere, and no
 * form value is read or stored.
 */
const KEY = 'bmc-callback';
/** The card appears this long after the visit began … */
const CARD_AFTER_MS = 45_000;
/** … but never sooner than this after a page opens, so it does not greet the visitor on arrival. */
const CARD_MIN_ON_PAGE_MS = 8_000;
/** Busy (another dialog open, typing, tab in the background): look again after this. */
const CARD_RETRY_MS = 5_000;

interface Visit {
  start: number;
  /** The card was shown, or is not needed: the pop-up was opened or a request was sent. */
  done: boolean;
}

/** null when the browser blocks storage: the card then stays away, as its one showing could not be remembered. */
const readVisit = (): Visit | null => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Partial<Visit> | null;
    if (saved && typeof saved.start === 'number') return { start: saved.start, done: saved.done === true };
    const fresh: Visit = { start: Date.now(), done: false };
    sessionStorage.setItem(KEY, JSON.stringify(fresh));
    return fresh;
  } catch {
    return null;
  }
};

const visit = readVisit();
const finish = () => {
  if (!visit || visit.done) return;
  visit.done = true;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Storage went away mid-visit: `visit.done` still holds for this page.
  }
};

const dialog = document.querySelector<HTMLDialogElement>('dialog[data-callback-dialog]');
const card = document.querySelector<HTMLElement>('[data-callback-card]');

// ---- corner card ----
const hideCard = () => {
  if (!card) return;
  card.removeAttribute('data-shown');
  card.hidden = true;
};

const showCard = () => {
  if (!card || !visit || visit.done) return;
  const typing = document.activeElement?.matches('input, textarea, select');
  if (document.hidden || typing || document.querySelector('dialog[open]')) {
    setTimeout(showCard, CARD_RETRY_MS);
    return;
  }
  finish();
  card.hidden = false;
  void card.offsetHeight; // start the transition from the hidden position
  card.setAttribute('data-shown', '');
};

if (card && visit && !visit.done) {
  card.querySelector('[data-callback-card-close]')?.addEventListener('click', hideCard);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideCard();
  });
  setTimeout(showCard, Math.max(CARD_AFTER_MS - (Date.now() - visit.start), CARD_MIN_ON_PAGE_MS));
}
document.addEventListener('callback:sent', finish);

// ---- pop-up ----
if (dialog) {
  const openDialog = () => {
    finish();
    hideCard();
    if (!dialog.open) dialog.showModal();
    // With a mouse, start in the first field. On touch, focusing a field would raise the keyboard over the form.
    const name = dialog.querySelector<HTMLInputElement>('input[name="name"]');
    if (name?.offsetParent && matchMedia('(hover: hover) and (pointer: fine)').matches) name.focus();
    else dialog.focus();
  };

  dialog.querySelector('[data-callback-close]')?.addEventListener('click', () => dialog.close());
  // A press that starts and ends on the backdrop closes it; dragging a text selection out of the form does not.
  let pressedBackdrop = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedBackdrop = e.target === dialog;
  });
  dialog.addEventListener('click', (e) => {
    if (pressedBackdrop && e.target === dialog) dialog.close();
  });

  /** "Request" links: the contact page's form (`/contact/#request`) and, on the home page, `#callback`. */
  const isRequestLink = (a: HTMLAnchorElement) =>
    a.origin === location.origin &&
    ((a.pathname === '/contact/' && a.hash === '#request') || (a.pathname === location.pathname && a.hash === '#callback'));

  document.addEventListener('click', (e) => {
    // New tab or window, or a link that opts out: leave the link alone.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('data-no-popup') || !isRequestLink(a)) return;
    e.preventDefault();
    openDialog();
  });
}

export {};
