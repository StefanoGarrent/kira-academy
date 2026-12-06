/** Buka/tutup elemen dengan animasi tinggi yang halus (Web Animations API). Tanpa animasi bila reduced motion. */
const running = new WeakMap<HTMLElement, Animation>();
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function slide(el: HTMLElement, open: boolean, opts: { items?: Iterable<HTMLElement>; done?: () => void; from?: number } = {}): void {
  const from = opts.from ?? (el.hidden ? 0 : el.getBoundingClientRect().height);
  running.get(el)?.cancel();
  el.hidden = false;
  if (reduced()) {
    el.hidden = !open;
    opts.done?.();
    return;
  }
  const to = open ? el.scrollHeight : 0;
  el.style.overflow = 'hidden';
  const anim = el.animate(
    [
      { height: `${from}px`, opacity: open ? 0.4 : 1 },
      { height: `${to}px`, opacity: open ? 1 : 0 },
    ],
    open
      ? { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' }
      : { duration: 400, easing: 'cubic-bezier(.55,0,.35,1)' },
  );
  running.set(el, anim);
  anim.onfinish = () => {
    running.delete(el);
    el.style.overflow = '';
    if (!open) el.hidden = true;
    opts.done?.();
  };
  if (open && opts.items) {
    Array.from(opts.items).forEach((item, i) =>
      item.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 420,
        delay: Math.min(i * 22, 400),
        easing: 'cubic-bezier(.22,1,.36,1)',
        fill: 'backwards',
      }),
    );
  }
}
