import type { Page } from '@playwright/test';

/** Catat setiap pemanggilan Element.animate (target, keyframe, durasi) agar tes animasi tidak bergantung waktu. */
export async function recordAnimations(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const w = window as unknown as { __anims: Array<{ id: string; props: string[]; duration: number }> };
    w.__anims = [];
    const orig = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, kf: Keyframe[] | PropertyIndexedKeyframes | null, opts?: number | KeyframeAnimationOptions) {
      const frames = Array.isArray(kf) ? kf : [];
      const duration = typeof opts === 'number' ? opts : Number(opts?.duration ?? 0);
      w.__anims.push({ id: this.id || (this.hasAttribute('data-collapse') ? 'collapse' : this.tagName), props: Object.keys(frames[0] ?? {}), duration });
      return orig.call(this, kf, opts);
    };
  });
}

export async function heightAnimations(page: Page, id: string): Promise<number[]> {
  return page.evaluate(
    (target) =>
      (window as unknown as { __anims: Array<{ id: string; props: string[]; duration: number }> }).__anims
        .filter((a) => a.id === target && a.props.includes('height'))
        .map((a) => a.duration),
    id,
  );
}
