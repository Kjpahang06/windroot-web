import { tick } from 'svelte';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lets a filtered list settle: what stays glides from its old place to its new one, what is new fades in.
// Call it in $effect.pre, just before the list changes.
export function settle(box: HTMLElement | undefined) {
	if (!box || calm()) return;
	const parts = () => [...box.querySelectorAll<HTMLElement>('li[id], h2, [data-part]')];
	const before = new Map(parts().map((e) => [e, e.getBoundingClientRect()] as const).filter(([, r]) => r.height));
	tick().then(() => {
		const seen: [HTMLElement, DOMRect][] = parts().map((e) => [e, e.getBoundingClientRect()]);
		for (const [e, now] of seen) {
			if (!now.height || now.bottom < -200 || now.top > innerHeight + 200) continue;
			const was = before.get(e);
			const dx = was ? was.left - now.left : 0, dy = was ? was.top - now.top : 0;
			if (was && !dx && !dy) continue;
			// from far away it would only be a blur
			const near = was && Math.abs(dx) + Math.abs(dy) < innerHeight * 0.8;
			e.animate(near ? [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }] : [{ opacity: 0 }, { opacity: 1 }], { duration: near ? 260 : 220, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
		}
	});
}

// Opens or closes a piece of the page by its height. Gives back when it is done.
export function unfold(e: HTMLElement, open: boolean): Promise<void> {
	if (calm()) return Promise.resolve();
	const h = e.scrollHeight;
	const from = e.getAnimations().length ? e.getBoundingClientRect().height : open ? 0 : h;
	e.getAnimations().forEach((a) => a.cancel());
	const a = e.animate([{ height: from + 'px', opacity: open ? 0 : 1 }, { height: (open ? h : 0) + 'px', opacity: open ? 1 : 0 }], { duration: 300, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: open ? 'none' : 'forwards' });
	return a.finished.then(() => { if (!open) a.cancel(); }, () => {});
}
