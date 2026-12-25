<script lang="ts">
	// Leaves over the whole page. They go where the wind goes.
	import { wind } from '#lib/wind.svelte.ts';
	let { behind = false }: { behind?: boolean } = $props();
	let canvas: HTMLCanvasElement;

	$effect(() => {
		const still = matchMedia('(prefers-reduced-motion: reduce)');
		if (still.matches) return;
		const g = canvas.getContext('2d')!;
		const px = 3;
		let w = 0, h = 0, id = 0, last = 0, wx = 1, wy = 0;
		const hues = [['#7fb446', '#4c7d33'], ['#f0a53a', '#b5651f'], ['#c5d25a', '#8a963a'], ['#e07c33', '#97481d']];
		type Leaf = { x: number; y: number; v: number; p: number; c: number };
		let all: Leaf[] = [];
		const size = () => {
			w = Math.ceil(innerWidth / px); h = Math.ceil(innerHeight / px);
			canvas.width = w; canvas.height = h;
			const n = innerWidth < 700 ? 9 : 20;
			all = Array.from({ length: n }, (_, i) => all[i] ?? { x: Math.random() * w, y: Math.random() * h, v: 0.6 + Math.random() * 0.8, p: Math.random() * 9, c: i % 4 });
		};
		const draw = (t: number) => {
			id = requestAnimationFrame(draw);
			if (t - last < 32) return; // thirty a second is plenty for leaves
			const dt = Math.min(0.1, (t - last) / 1000); last = t;
			wx += (wind.x - wx) * Math.min(1, dt * 2.2); wy += (wind.y - wy) * Math.min(1, dt * 2.2);
			const gust = 1 + 0.5 * Math.max(0, Math.sin(t * 0.0005)) + 0.25 * Math.sin(t * 0.0013);
			g.clearRect(0, 0, w, h);
			for (const l of all) {
				l.p += dt * 2.4;
				l.x += (wx * 34 * l.v * gust - wy * Math.sin(l.p) * 9) * dt;
				l.y += (wy * 34 * l.v * gust + wx * Math.sin(l.p) * 9 + 5 * (1 - Math.abs(wy))) * dt;
				if (l.x < -6) l.x = w + 5; else if (l.x > w + 6) l.x = -5;
				if (l.y < -6) l.y = h + 5; else if (l.y > h + 6) l.y = -5;
				const x = l.x | 0, y = l.y | 0, [a, b] = hues[l.c];
				if (Math.sin(l.p * 1.3) > 0) { g.fillStyle = a; g.fillRect(x + 1, y, 3, 1); g.fillRect(x, y + 1, 4, 1); g.fillStyle = b; g.fillRect(x, y + 2, 3, 1); }
				else { g.fillStyle = b; g.fillRect(x + 1, y, 1, 3); g.fillStyle = a; g.fillRect(x + 2, y, 1, 2); }
			}
		};
		const nap = () => { cancelAnimationFrame(id); if (!document.hidden) { last = performance.now(); id = requestAnimationFrame(draw); } };
		size(); nap();
		addEventListener('resize', size); document.addEventListener('visibilitychange', nap);
		return () => { cancelAnimationFrame(id); removeEventListener('resize', size); document.removeEventListener('visibilitychange', nap); };
	});
</script>

<canvas bind:this={canvas} class={{ behind }} aria-hidden="true"></canvas>

<style>
	canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100lvh; pointer-events: none; z-index: 10; }
	.behind { z-index: -1; }
	@media print { canvas { display: none; } }
</style>
