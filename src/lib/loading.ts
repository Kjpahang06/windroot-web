// Pictures that are still on their way get a quiet shimmer in their place, and fade in when they arrive (img.wait and img.came in app.css).
export function watchPictures(): () => void {
	const late = (e: Element) => {
		if (!(e instanceof HTMLImageElement) || 'bare' in e.dataset || !e.getAttribute('src')) return;
		if (e.complete && e.naturalWidth) e.classList.remove('wait');
		else { e.classList.remove('came'); e.classList.add('wait'); }
	};
	const came = (ev: Event) => {
		const e = ev.target;
		if (!(e instanceof HTMLImageElement) || !e.classList.contains('wait')) return;
		e.classList.remove('wait');
		if (ev.type === 'load') { e.classList.add('came'); e.addEventListener('animationend', () => e.classList.remove('came'), { once: true }); }
	};
	const all = (n: ParentNode) => n.querySelectorAll('img').forEach(late);
	const eye = new MutationObserver((list) => {
		for (const m of list) {
			if (m.type === 'attributes') late(m.target as Element);
			else for (const n of m.addedNodes) if (n instanceof Element) { late(n); all(n); }
		}
	});
	all(document);
	eye.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
	document.addEventListener('load', came, true); document.addEventListener('error', came, true);
	return () => { eye.disconnect(); document.removeEventListener('load', came, true); document.removeEventListener('error', came, true); };
}

// Asks for pictures before they are needed, so a click never waits for them.
export function fetchAhead(...src: string[]) { for (const s of src) { const i = new Image(); i.src = s; } }
