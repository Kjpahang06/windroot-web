<script lang="ts">
	// The one rule that makes Windroot different, to try out: arrows bend and fire spreads the way the wind blows.
	import { wind } from '#lib/wind.svelte.ts';
	let canvas: HTMLCanvasElement;
	let box: HTMLDivElement;
	let bent = $state(0), burnt = $state(0);
	const G = 200; // height in game pixels; the width follows the screen

	$effect(() => {
		const g = canvas.getContext('2d')!;
		g.imageSmoothingEnabled = false;
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pic = (s: string) => { const i = new Image(); i.src = s; return i; };
		const sky = pic('/art/heroes/skyshot-s.webp'), witch = pic('/art/heroes/cinderwitch-s.webp'), straw = pic('/art/creatures/straw-man.webp');
		let w = 480, scale = 4, id = 0, last = 0, seen = false, time = 0;
		let grass: { x: number; y: number; h: number; c: string; p: number; burn: number; ash: number }[] = [];
		let men: { x: number; y: number; hit: number; out: number }[] = [];
		type Arrow = { x: number; y: number; vx: number; vy: number; life: number; from: number; trail: [number, number][] };
		let arrows: Arrow[] = [], sparks: { x: number; y: number; vx: number; vy: number; t: number; c: string }[] = [];
		let shoot = 1, draw0 = 0, lit = 1.5, target = 0, aimAt: { x: number; y: number } | null = null;
		const me = { x: 0, y: 0 }, her = { x: 0, y: 0 };
		const rnd = (a: number, b: number) => a + Math.random() * (b - a);

		const plant = () => {
			const r = box.getBoundingClientRect();
			scale = Math.max(2, Math.round(r.height / G)); w = Math.ceil(r.width / scale); const h = Math.ceil(r.height / scale);
			canvas.width = w; canvas.height = h; canvas.style.width = w * scale + 'px'; canvas.style.height = h * scale + 'px'; g.imageSmoothingEnabled = false;
			me.x = w * 0.22; me.y = h * 0.62; her.x = w * 0.55; her.y = h * 0.36;
			men = (w < 260 ? [[0.8, 0.3], [0.78, 0.6], [0.5, 0.84]] : [[0.72, 0.24], [0.86, 0.48], [0.7, 0.8], [0.42, 0.86], [0.4, 0.2]]).map(([x, y]) => ({ x: x * w, y: y * h, hit: 0, out: 0 }));
			const tones = ['#5b8c3c', '#6ea149', '#4d7a37', '#86b455'];
			grass = Array.from({ length: Math.round((w * h) / 105) }, () => ({ x: rnd(0, w), y: rnd(8, h), h: rnd(4, 9), c: tones[(Math.random() * 4) | 0], p: rnd(0, 6), burn: 0, ash: 0 })).sort((a, b) => a.y - b.y);
		};
		const light = (x: number, y: number, r: number) => { for (const t of grass) if (!t.ash && !t.burn && Math.hypot(t.x - x, t.y - y) < r) t.burn = rnd(1.1, 1.9); };
		const puff = (x: number, y: number, n: number, c: string) => { for (let i = 0; i < n; i++) sparks.push({ x, y, vx: rnd(-40, 40), vy: rnd(-60, 6), t: rnd(0.25, 0.7), c }); };

		const step = (dt: number) => {
			time += dt;
			const wx = wind.x, wy = wind.y;
			// the archer: a shot every second or so, at the next straw man or wherever you pointed
			shoot -= dt; draw0 = Math.max(0, draw0 - dt);
			if (shoot <= 0) {
				let to = aimAt; aimAt = null;
				if (!to) { for (let i = 0; i < men.length; i++) { target = (target + 1) % men.length; if (!men[target].out) break; } to = { x: men[target].x, y: men[target].y - 10 }; }
				const dx = to.x - me.x, dy = to.y - (me.y - 14), d = Math.hypot(dx, dy) || 1;
				arrows.push({ x: me.x + (dx / d) * 9, y: me.y - 14 + (dy / d) * 9, vx: (dx / d) * 190, vy: (dy / d) * 190, life: 2.2, from: Math.atan2(dy, dx), trail: [] });
				shoot = 1.15; draw0 = 0.3; me.x += 0;
			}
			for (const a of arrows) {
				a.vx += wx * 118 * dt; a.vy += wy * 118 * dt; a.life -= dt; a.x += a.vx * dt; a.y += a.vy * dt;
				a.trail.push([a.x, a.y]); if (a.trail.length > 13) a.trail.shift();
				for (const m of men) if (!m.out && Math.abs(a.x - m.x) < 9 && Math.abs(a.y - (m.y - 12)) < 14) { const turn = Math.abs(((Math.atan2(a.vy, a.vx) - a.from + 9.42) % 6.283) - 3.1416) > 0.14; m.hit = 0.3; m.out = 2.4; a.life = 0; if (turn) bent++; puff(m.x, m.y - 14, turn ? 18 : 9, turn ? '#fff3b0' : '#d9b45a'); break; }
			}
			arrows = arrows.filter((a) => a.life > 0 && a.x > -20 && a.x < w + 20 && a.y > -20 && a.y < canvas.height + 20);
			// the witch: drops an ember just downwind of herself; the grass does the rest
			lit -= dt; if (lit <= 0) { light(her.x + wx * 17, her.y + wy * 13, 8); lit = 5.2; }
			for (const t of grass) {
				if (t.burn > 0) {
					t.burn -= dt;
					if (Math.random() < dt * 4.4) { const r = rnd(5, 19); light(t.x + wx * r + rnd(-6, 6), t.y + wy * r * 0.8 + rnd(-5, 5), 4.5); }
					if (t.burn <= 0) { t.ash = rnd(2.4, 4); burnt++; }
					for (const m of men) if (!m.out && Math.hypot(t.x - m.x, t.y - m.y) < 8) { m.hit = 0.3; m.out = 3; puff(m.x, m.y - 12, 14, '#ff9a3c'); }
				} else if (t.ash > 0) t.ash -= dt;
			}
			for (const m of men) { m.hit = Math.max(0, m.hit - dt); m.out = Math.max(0, m.out - dt); }
			for (const s of sparks) { s.t -= dt; s.vx += wx * 90 * dt; s.vy += (wy * 90 + 40) * dt; s.x += s.vx * dt; s.y += s.vy * dt; }
			sparks = sparks.filter((s) => s.t > 0);
		};
		const cell = (im: HTMLImageElement, c: number, r: number, x: number, y: number, flip = false) => {
			if (!im.complete || !im.naturalWidth) return;
			g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1); g.drawImage(im, c * 64, r * 64, 64, 64, -32, -50, 64, 64); g.restore();
		};
		const shade = (x: number, y: number, r: number) => { g.fillStyle = '#20401f88'; g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, 7); g.fill(); };
		const paint = () => {
			const h = canvas.height, wx = wind.x, wy = wind.y;
			g.fillStyle = '#4a7a35'; g.fillRect(0, 0, w, h);
			g.fillStyle = '#54883b'; for (let i = 0; i < 26; i++) g.fillRect(((i * 97) % w) - 20, (i * 61) % h, 46 + ((i * 13) % 40), 9);
			// lines of wind
			g.fillStyle = '#d6fff330';
			for (let i = 0; i < 14; i++) { const q = (time * (0.35 + (i % 5) * 0.07) + i * 0.173) % 1, L = w + 160; const cx = w / 2 + wx * (q - 0.5) * L - wy * ((i * 71) % L - L / 2), cy = h / 2 + wy * (q - 0.5) * L + wx * ((i * 71) % L - L / 2); for (let k = 0; k < 16; k++) g.fillRect(Math.round(cx - wx * k * 2.4), Math.round(cy - wy * k * 2.4 + Math.sin(k * 0.4 + i) * 1.4), 2, 1); }
			const things: [number, () => void][] = [];
			for (const t of grass) {
				if (t.ash > 0) { g.fillStyle = '#2f3b26'; g.fillRect(Math.round(t.x) - 2, Math.round(t.y) - 1, 5, 2); continue; }
				things.push([t.y, () => {
					const lean = (wx * 3.4 + Math.sin(time * 3 + t.p + t.x * 0.03) * 1.3) * (t.h / 8);
					for (let k = 0; k < 3; k++) { const bx = Math.round(t.x) + (k - 1) * 2, H = t.h - Math.abs(k - 1) * 2; g.fillStyle = t.burn ? '#6e4a22' : t.c; for (let y = 0; y < H; y++) g.fillRect(bx + Math.round(lean * (y / H) ** 2), Math.round(t.y - y - wy * -1 * (y / H)), 1, 1); }
					if (t.burn) { const f = 4 + ((Math.sin(time * 18 + t.p) + 1) * 3) | 0; g.fillStyle = '#e8541f'; g.fillRect(Math.round(t.x - 2 + wx * 2), Math.round(t.y - f), 5, f); g.fillStyle = '#ffb23e'; g.fillRect(Math.round(t.x - 1 + wx * 3), Math.round(t.y - f - 2), 3, f); g.fillStyle = '#ffeaa0'; g.fillRect(Math.round(t.x), Math.round(t.y - f + 1), 1, Math.max(1, f - 3)); }
				}]);
			}
			for (const m of men) things.push([m.y, () => { if (m.out > 0 && m.hit <= 0) { g.fillStyle = '#c9a24a'; g.fillRect(Math.round(m.x) - 4, Math.round(m.y) - 2, 9, 2); return; } shade(m.x, m.y, 9); if (!straw.naturalWidth) return; const fw = straw.naturalWidth / 12, fh = straw.naturalHeight; g.save(); if (m.hit > 0) g.filter = 'brightness(2.4)'; g.drawImage(straw, 0, 0, fw, fh, Math.round(m.x - fw / 2 + (m.hit > 0 ? Math.sin(time * 70) * 2 : 0)), Math.round(m.y - fh + 2), fw, fh); g.restore(); }]);
			const f = calm ? 0 : Math.floor(time * 7) % 8;
			things.push([me.y, () => { shade(me.x, me.y, 9); if (draw0 > 0) cell(sky, 3 + Math.floor((0.3 - draw0) * 22) % 6, 2, me.x, me.y); else cell(sky, f, 0, me.x, me.y); }]);
			things.push([her.y, () => { shade(her.x, her.y, 9); cell(witch, lit > 4.5 ? Math.min(7, Math.floor((5.2 - lit) * 11)) : f, lit > 4.5 ? 3 : 0, her.x, her.y); }]);
			things.sort((a, b) => a[0] - b[0]); for (const t of things) t[1]();
			for (const a of arrows) {
				a.trail.forEach(([x, y], i) => { g.fillStyle = `rgba(200,245,255,${(i / a.trail.length) * 0.55})`; g.fillRect(Math.round(x), Math.round(y), 2, 1); });
				const d = Math.hypot(a.vx, a.vy); for (let k = 0; k < 10; k++) { g.fillStyle = k < 2 ? '#f3f7ff' : k > 7 ? '#e0574a' : '#8a5a34'; g.fillRect(Math.round(a.x - (a.vx / d) * k), Math.round(a.y - (a.vy / d) * k), k < 2 ? 2 : 1, k < 2 ? 2 : 1); }
			}
			for (const s of sparks) { g.fillStyle = s.c; g.fillRect(Math.round(s.x), Math.round(s.y), 2, 2); }
		};
		const loop = (t: number) => { id = requestAnimationFrame(loop); if (t - last < 15) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; step(dt); paint(); };
		const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(id); if (seen) { last = performance.now(); id = requestAnimationFrame(loop); } }, { rootMargin: '80px' });
		plant(); paint(); eye.observe(box);
		const grow = new ResizeObserver(() => { plant(); paint(); }); grow.observe(box);
		const point = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); aimAt = { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; shoot = Math.min(shoot, 0.05); };
		canvas.addEventListener('pointerdown', point);
		return () => { cancelAnimationFrame(id); eye.disconnect(); grow.disconnect(); canvas.removeEventListener('pointerdown', point); };
	});
</script>

<section aria-labelledby="wind-h">
	<div class="words">
		<h2 id="wind-h">The wind decides</h2>
		<p>It blows in eight directions and turns in the middle of a fight. With it behind you, you run faster and dash farther. Against it you are slower, but your Gale fills twice as fast. When Gale is full, you choose where it blows.</p>
		<p>Try it here. Turn the compass in the corner: arrows bend, and fire walks downwind. Tap the grass to shoot.</p>
		<p class="now" aria-live="polite">The wind blows {wind.name}.{#if bent} {bent} curved {bent === 1 ? 'arrow has' : 'arrows have'} hit.{/if}</p>
		<div class="turns" role="group" aria-label="Turn the wind">
			<button onclick={() => wind.turn(wind.dir - 1)}>Turn left</button><button onclick={() => wind.turn(wind.dir + 1)}>Turn right</button>
		</div>
	</div>
	<div class="field" bind:this={box}><canvas bind:this={canvas} aria-label="A meadow. An archer shoots at straw men and a witch lights the grass; both follow the wind."></canvas></div>
</section>

<style>
	section { position: relative; background: #4a7a35; display: grid; grid-template-columns: minmax(19rem, 34rem) 1fr; }
	.words { padding: clamp(3rem, 8vw, 6.5rem) 2.5rem clamp(3rem, 8vw, 6rem) var(--edge); background: linear-gradient(90deg, #274b2b 72%, #274b2b00); position: relative; z-index: 2; margin-right: -7rem; padding-right: 8.5rem; }
	h2 { margin-bottom: 1.2rem; }
	.now { font-weight: 700; color: var(--gold); }
	.turns { display: flex; gap: 0.6rem; }
	.turns button { background: #17331f; border: 2px solid #7ea35c; padding: 0.55rem 1.1rem; min-height: 44px; font: 700 1.05rem/1 var(--head); }
	.turns button:hover { background: #20472c; }
	.field { min-height: 620px; overflow: hidden; position: relative; }
	canvas { position: absolute; left: 0; top: 0; cursor: crosshair; touch-action: manipulation; }
	@media (max-width: 900px) { section { display: block; } .words { margin: 0; padding: 3rem var(--edge) 1.6rem; background: #274b2b; } .field { min-height: 0; height: 64svh; } }
</style>
