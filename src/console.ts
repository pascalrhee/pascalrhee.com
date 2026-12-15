import { playCue, restoreSound, toggleSound, warmSound } from './sound.ts';

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});
const dateFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

const time = document.querySelector('[data-clock-time]');
const date = document.querySelector('[data-clock-date]');
const grid = document.querySelector<HTMLElement>('[data-channel-grid]');
const hand = document.querySelector<HTMLElement>('[data-console-hand]');

let clockTimer: number | undefined;
let navigationTimer: number | undefined;

function updateClock() {
  window.clearTimeout(clockTimer);
  if (!time || !date) return;
  const now = new Date();
  time.textContent = timeFormat.format(now);
  date.textContent = dateFormat.format(now);
  clockTimer = window.setTimeout(
    updateClock,
    60_000 - (now.getTime() % 60_000),
  );
}

function tileFrom(target: EventTarget | null) {
  return target instanceof Element
    ? target.closest<HTMLAnchorElement>('[data-console-tile]')
    : null;
}

function attachHand(menu: HTMLElement, pointer: HTMLElement) {
  const forcedColors = matchMedia('(forced-colors: active)');
  const hide = () => {
    pointer.hidden = true;
    menu.removeAttribute('data-hand-active');
  };

  menu.addEventListener('pointermove', (event) => {
    if (
      forcedColors.matches ||
      event.pointerType !== 'mouse' ||
      !tileFrom(event.target)
    ) {
      hide();
      return;
    }
    pointer.style.translate =
      event.clientX - 4 + 'px ' + (event.clientY - 2) + 'px';
    if (pointer.hidden) {
      pointer.hidden = false;
      menu.setAttribute('data-hand-active', '');
    }
  });
  menu.addEventListener('pointerleave', hide);
  menu.addEventListener('pointercancel', hide);
  forcedColors.addEventListener('change', hide);
  window.addEventListener('pagehide', hide);
}

if (grid && hand) attachHand(grid, hand);

document.addEventListener('pointerover', (event) => {
  const tile = tileFrom(event.target);
  if (!tile || event.pointerType !== 'mouse') return;
  if (event.relatedTarget instanceof Node && tile.contains(event.relatedTarget))
    return;
  playCue('focus');
});

document.addEventListener('focusin', (event) => {
  if (tileFrom(event.target)?.matches(':focus-visible')) playCue('focus');
});

document.addEventListener('keydown', (event) => {
  if (event.isTrusted) warmSound();
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest('[data-sound-switch]')) {
    toggleSound();
    return;
  }

  const tile = tileFrom(target);
  const link = tile ?? target.closest<HTMLAnchorElement>('.home-link');
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    if (event.isTrusted) warmSound();
    return;
  }

  if (tile) {
    history.replaceState(
      { ...history.state, portfolioChannel: tile.dataset.channel },
      '',
    );
  }
  window.clearTimeout(navigationTimer);
  const next = new URL(link.href);
  const played = playCue(tile ? 'open' : 'home', true);
  if (
    !played ||
    next.origin !== location.origin ||
    next.pathname === location.pathname
  )
    return;

  event.preventDefault();
  navigationTimer = window.setTimeout(
    () => location.assign(next.href),
    tile ? 150 : 110,
  );
});

function restoreChannelFocus() {
  const name = history.state?.portfolioChannel;
  if (!grid || location.hash || typeof name !== 'string') return;

  const tile = [
    ...grid.querySelectorAll<HTMLAnchorElement>('[data-console-tile]'),
  ].find((link) => link.dataset.channel === name);
  tile?.focus({ preventScroll: true });
}

window.addEventListener('pageshow', (event) => {
  updateClock();
  restoreSound();
  const arrival = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined;
  if (event.persisted || arrival?.type === 'back_forward')
    restoreChannelFocus();
});
window.addEventListener('popstate', restoreChannelFocus);

window.addEventListener('pagehide', () => {
  window.clearTimeout(clockTimer);
  window.clearTimeout(navigationTimer);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateClock();
});

updateClock();
restoreSound();
