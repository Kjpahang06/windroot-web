<script lang="ts">
	// The change of scene, as in the game: a gust of leaves sweeps over the screen, the page changes behind it, and the gust blows on.
	import { onNavigate } from '$app/navigation';
	import { wind } from '#lib/wind.svelte.ts';
	let canvas: HTMLCanvasElement;
	let on = $state(false);
	let busy = false;
	const COVER = 340, OPEN = 460, N = 72;
	// the dark behind the leaves and three leaf colours, by the page the gust goes to
	const tones: Record<string, [string, string, string, string]> = {
		'': ['#0b2422', '#143f38', '#2a7a63', '#5cb58c'], play: ['#0a2430', '#123f52', '#2b7f97', '#6fc3cf'], story: ['#1d2410', '#374518', '#6d8431', '#b3bf57'],
		wiki: ['#2a1a10', '#50331b', '#96622b', '#dd9d46'], trailers: ['#24132c', '#46265a', '#855099', '#c48bcf'], download: ['#2b2410', '#554515', '#9c7f28', '#e6c257']
	};
	let leaf: HTMLImageElement | undefined;
	$effect(() => { leaf = new Image(); leaf.src = '/art/ui/gust-leaf.png'; });

	const tint = (c: string) => {
		const k = document.createElement('canvas'); k.width = k.height = 40; const g = k.getContext('2d')!;
		g.drawImage(leaf!, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(0, 0, 40, 40);
		g.globalCompositeOperation = 'destination-in'; g.drawImage(leaf!, 0, 0); return k;
	};
	const wait = (ms: number, step: (t: number) => void) => new Promise<void>((done) => {
		let from = 0; const f = (t: number) => { from ||= t; const k = Math.min(1, (t - from) / ms); step(k); if (k < 1) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f);
	});

	onNavigate((n) => {
		if (busy || n.from?.url.pathname === n.to?.url.pathname || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		busy = true;
		const [dark, ...light] = tones[n.to?.url.pathname.split('/')[1] ?? ''] ?? tones[''];
		// a third of the real pixels: the leaves are pixel art, and phones have little to draw
		const px = innerWidth < 700 ? 2 : 3, w = canvas.width = Math.ceil(innerWidth / px), h = canvas.height = Math.ceil(innerHeight / px);
		const g = canvas.getContext('2d')!; g.imageSmoothingEnabled = false;
		const ready = leaf?.complete && leaf.naturalWidth > 0, pics = ready ? light.map(tint) : [];
		const back = wind.x < -0.5 ? -1 : 1;
		const all = Array.from({ length: N }, (_, i) => { const far = Math.random(); return { front: i < N / 2, y: ((i % (N / 2)) + Math.random()) / (N / 2), ahead: (far ** 3 * 230 - 20) / px * 1.6, s: (150 - far * 85) / px / 40 * (innerWidth < 700 ? 0.8 : 1.15), r: Math.random() * 6.3, c: i % 3 }; });
		// faint ones blow about in the dark, so it is never empty
		const faint = ready ? tint(light[0]) : null, inside = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random(), v: 0.18 + Math.random() * 0.3, s: (50 + Math.random() * 110) / px / 40, r: Math.random() * 6.3 }));
		const born = performance.now();
		// k: -1 still off to one side, 0 covers everything, 1 gone to the other
		const sweep = (k: number) => {
			const t = (performance.now() - born) / 1000, x = k * (w + 420 / px);
			g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
			if (back < 0) g.setTransform(-1, 0, 0, 1, w, 0);
			g.fillStyle = dark; g.fillRect(Math.round(x - 40 / px), 0, w + 80 / px, h);
			if (!ready) return;
			g.globalAlpha = 0.55;
			for (const l of inside) {
				const lx = x + ((l.x + t * l.v) % 1) * (w + 40) - 20, ly = (l.y + Math.sin(t * 1.6 + l.r) * 0.03) * h;
				g.save(); g.translate(Math.round(lx), Math.round(ly)); g.rotate(l.r - t * 1.6); g.scale(l.s, l.s); g.drawImage(faint!, -20, -20); g.restore();
			}
			g.globalAlpha = 1;
			for (const [i, l] of all.entries()) {
				const lx = x + (l.front ? w + 40 / px + l.ahead : -40 / px - l.ahead) + Math.sin(l.y * 9 + t * 5 + i) * 16 / px, ly = l.y * (h + 40) - 20;
				g.save(); g.translate(Math.round(lx), Math.round(ly)); g.rotate(l.r - t * 4.2 * (0.5 + l.y * 0.5)); g.scale(l.s, l.s); g.drawImage(pics[l.c], -20, -20); g.restore();
			}
		};
		sweep(-1); on = true; document.documentElement.classList.add('sweeping');
		return new Promise<void>((go) => {
			void (async () => {
				await wait(COVER, (t) => sweep(-1 + (1 - (1 - t) ** 3)));
				go();
				try { await Promise.race([n.complete, new Promise((r) => setTimeout(r, 4000))]); } catch { /* the page did not come: uncover what is there */ }
				await wait(60, () => sweep(0));
				await wait(OPEN, (t) => sweep(t * t * (3 - 2 * t)));
				on = false; busy = false; document.documentElement.classList.remove('sweeping');
			})();
		});
	});
</script>

<canvas bind:this={canvas} class={{ on }} aria-hidden="true"></canvas>

<style>
	canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100lvh; z-index: 40; visibility: hidden; pointer-events: none; image-rendering: pixelated; }
	.on { visibility: visible; pointer-events: auto; }
	@media print { canvas { display: none; } }
</style>
