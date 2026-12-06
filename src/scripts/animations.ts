import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Animasi halaman. Keluar lebih awal bila pengguna memilih reduced motion.
 * Keadaan awal (opacity 0) hanya dipasang dari JS, jadi tanpa JS konten tetap terlihat.
 */
export function initAnimations(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('js-anim');

  // Muncul saat di-scroll (elemen yang sudah terlihat dilewati agar tidak berkedip)
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Hero hidup — loop hanya berjalan saat hero terlihat
  const loops = gsap.timeline({ paused: true });
  loops
    .to('[data-anim="hero-drone"]', { y: -14, rotate: -4, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0)
    .to('[data-anim="hero-chip"]', { y: 10, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.4)
    .to('[data-anim="hero-mascot"]', { rotate: -3, y: -6, transformOrigin: '50% 100%', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0)
    .to('[data-anim="hero-wave"]', { xPercent: -2, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? loops.play() : loops.pause()),
  });

  // Parallax kursor, hanya di perangkat dengan mouse
  const root = document.querySelector<HTMLElement>('[data-parallax-root]');
  if (root && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => ({
      depth: Number(el.dataset.parallax) || 1,
      x: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' }),
    }));
    document.getElementById('hero')?.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => {
        l.x(nx * 18 * l.depth);
        l.y(ny * 14 * l.depth);
      });
    });
  }

  // Jalur belajar: garis mengalir dari nomor 1 ke 5, tiap nomor menyala saat dicapai
  const fills = gsap.utils.toArray<HTMLElement>('#jalur [data-path-fill]');
  const dots = gsap.utils.toArray<HTMLElement>('#jalur [data-stage-dot]');
  if (fills.length && dots.length) {
    gsap.set(fills, { '--p': 0 });
    const reach = (dot: HTMLElement) => {
      dot.setAttribute('data-reached', '');
      gsap.fromTo(dot, { scale: 1 }, { scale: 1.14, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' });
    };
    const flow = gsap.timeline({ paused: true });
    flow.call(() => reach(dots[0]));
    fills.forEach((fill, i) => {
      flow.to(fill, { '--p': 1, duration: 0.6, ease: 'power1.inOut' }, '+=0.1');
      flow.call(() => reach(dots[i + 1]));
    });
    ScrollTrigger.create({ trigger: '#jalur [data-stage]', start: 'top 75%', once: true, onEnter: () => flow.play() });
  }

  // Angka menghitung naik
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const target = Number(el.dataset.count);
    const counter = { v: 0 };
    gsap.to(counter, {
      v: target,
      duration: 1.4,
      ease: 'power1.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.v));
      },
      onStart: () => {
        el.textContent = '0';
      },
    });
  });
}
