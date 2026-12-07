/**
 * Ikon hero bisa ditarik (mouse/sentuh). Saat dilepas, kembali ke posisi asal dengan pegas yang halus.
 * Memakai properti CSS `translate` agar tidak bentrok dengan transform dari parallax/animasi melayang.
 */
const STIFFNESS = 140;
const DAMPING = 15; // rasio redaman ±0.63: sedikit memantul, tetap lembut

export function initDragBubbles(root: HTMLElement | null): void {
  if (!root) return;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.querySelectorAll<HTMLElement>('[data-bubble]').forEach((el) => {
    let x = 0, y = 0, vx = 0, vy = 0;
    let offX = 0, offY = 0, pointer = -1, raf = 0;
    const apply = () => (el.style.translate = `${x}px ${y}px`);
    const settled = (duration: number) => {
      x = y = vx = vy = 0;
      el.style.translate = '';
      el.dispatchEvent(new CustomEvent('bubble:settled', { bubbles: true, detail: { duration } }));
    };

    const springBack = () => {
      if (reduced()) return settled(0);
      const start = performance.now();
      let last = start;
      const tick = (now: number) => {
        const dt = Math.min((now - last) / 1000, 1 / 30);
        last = now;
        vx += (-STIFFNESS * x - DAMPING * vx) * dt;
        vy += (-STIFFNESS * y - DAMPING * vy) * dt;
        x += vx * dt;
        y += vy * dt;
        if (Math.hypot(x, y) < 0.3 && Math.hypot(vx, vy) < 2) return settled(now - start);
        apply();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      cancelAnimationFrame(raf);
      pointer = e.pointerId;
      el.setPointerCapture(pointer);
      offX = e.clientX - x;
      offY = e.clientY - y;
      vx = vy = 0;
      el.setAttribute('data-dragging', '');
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointer) return;
      x = e.clientX - offX;
      y = e.clientY - offY;
      apply();
    });
    const release = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = -1;
      el.removeAttribute('data-dragging');
      springBack();
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
  });
}
