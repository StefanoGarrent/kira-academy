/** ARIA tabs untuk pemilih jenjang. Tanpa JS semua panel tetap tampil. */
export function initClassFinder(): void {
  const root = document.getElementById('jenjang');
  if (!root) return;
  const list = root.querySelector<HTMLElement>('[role="tablist"]')!;
  const indicator = list.querySelector<HTMLElement>('[data-tab-indicator]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1;

  // Indikator meluncur ke tab terpilih (bergerak juga ke baris lain di HP yang memakai 2 kolom).
  const placeIndicator = (animate: boolean) => {
    if (!indicator || current < 0) return;
    const t = tabs[current];
    indicator.style.transition = animate && !reduced()
      ? 'transform .5s cubic-bezier(.22,1,.36,1), width .5s cubic-bezier(.22,1,.36,1), height .5s cubic-bezier(.22,1,.36,1)'
      : 'none';
    indicator.style.width = `${t.offsetWidth}px`;
    indicator.style.height = `${t.offsetHeight}px`;
    indicator.style.transform = `translate(${t.offsetLeft}px, ${t.offsetTop}px)`;
  };

  const select = (index: number, focus = false) => {
    const changed = current !== -1 && index !== current;
    current = index;
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    placeIndicator(changed);
    if (changed && !reduced()) {
      panels[index].animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' },
      );
    }
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
  });
  list.setAttribute('data-enhanced', '');
  select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')));
  if ('ResizeObserver' in window) new ResizeObserver(() => placeIndicator(false)).observe(list);
}
