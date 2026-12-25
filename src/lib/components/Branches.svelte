<script lang="ts">
	// Everything in the game, tied to the World Tree the way people used to tie their ribbons. The wind moves them.
	import { wind } from '#lib/wind.svelte.ts';
	// the banners roll out when the tree comes into view
	let box: HTMLElement;
	let out = $state(true);
	$effect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || box.getBoundingClientRect().top < innerHeight) return;
		out = false;
		const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { out = true; eye.disconnect(); } }, { threshold: 0.3 });
		eye.observe(box.querySelector('ul')!);
		return () => eye.disconnect();
	});
	// x, y: where on the painting the string is tied (its own pixels); len: how far it hangs
	const ribbons = [
		{ n: 16, name: 'heroes', href: '/wiki/heroes', pic: '/art/skills/galeblade-3.webp', x: 492, y: 113, len: 24, text: 'Each fights by a rule of their own' },
		{ n: 10, name: 'lands', href: '/wiki/lands', pic: '/art/lands/canopy-s.webp', x: 520, y: 116, len: 80, text: 'Each with a wind of its own' },
		{ n: 10, name: 'elders', href: '/wiki/elders', pic: '/art/bits/GateBoss.webp', x: 548, y: 122, len: 14, text: 'The last fight of every land' },
		{ n: 50, name: 'creatures', href: '/wiki/creatures', pic: '/art/bits/GateElite.webp', x: 573, y: 126, len: 74, text: 'Some of them only want soup' },
		{ n: 42, name: 'blessings', href: '/wiki/blessings', pic: '/art/blessings/heart-of-the-storm.webp', x: 640, y: 126, len: 74, text: 'Six elements that mix' },
		{ n: 25, name: 'relics', href: '/wiki/relics', pic: '/art/relics/wind-chime.webp', x: 665, y: 122, len: 14, text: 'Small treasures that last a run' },
		{ n: 20, name: 'traits', href: '/wiki/traits', pic: '/art/traits/glass-seed.webp', x: 694, y: 118, len: 80, text: 'One gift and one price' },
		{ n: 11, name: 'chapters', href: '/story', pic: '/art/bits/MenuCodex.webp', x: 722, y: 112, len: 24, text: 'One story, two ways to end it' }
	];
	let w = $state(0), h = $state(0);
	// the part of the painting that shows: the tree in the middle
	const k = $derived(Math.max((w || 1440) / 560, (h || 760) / 262));
	const left = $derived((w || 1440) / 2 - 606 * k), top = $derived((h || 760) - 270 * k);
</script>

<section aria-labelledby="all-h" class={{ rolled: !out }} bind:this={box} bind:clientWidth={w} bind:clientHeight={h} style="--lean:{wind.x * 7}deg;--k:{k}px">
	<img class="paint pixel" src="/art/lands/bloom.webp" alt="" width="900" height="270" loading="lazy" style="width:{900 * k}px;height:{270 * k}px;left:{left}px;top:{top}px" />
	<div class="say">
		<h2 id="all-h">Tied to the branches</h2>
		<p>People used to tie ribbons here, and ask for one more year. These hold everything there is to know about the game.</p>
	</div>
	<ul>
		{#each ribbons as r, i (r.name)}
			<li style="--x:{left + r.x * k}px;--y:{top + r.y * k}px;--len:{r.len * k}px;--cloth:url(/art/ui/cloth-{r.name}.png);--d:{-i * 0.7}s;--i:{i}">
				<a href={r.href}>
					<img src={r.pic} alt="" width="84" height="84" loading="lazy" />
					<strong>{r.n} {r.name}</strong>
					<span>{r.text}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	section { position: relative; height: clamp(760px, 62vw, 1080px); overflow: hidden; background: #3f86c8; }
	.paint { position: absolute; max-width: none; }
	.say::before { content: ''; position: absolute; inset: -40% -30% -45% -60%; background: radial-gradient(closest-side, #17497be6 35%, transparent); z-index: -1; }
	.say { position: absolute; left: var(--edge); top: clamp(2.5rem, 5vw, 4.5rem); width: min(24rem, 25vw); z-index: 2; text-shadow: 0 2px 0 #133a5caa; color: #fff; }
	h2 { margin-bottom: 0.8rem; font-size: clamp(2.1rem, 1.3rem + 2.4vw, 3.6rem); }
	ul { list-style: none; margin: 0; padding: 0; }
	li { position: absolute; left: var(--x); top: var(--y); transform-origin: 0 0; animation: hang 4.6s ease-in-out var(--d) infinite alternate; }
	li::before { content: ''; position: absolute; left: -2px; top: 0; width: 4px; height: calc(var(--len) + 14px); background: #2f3d1e; }
	/* the banner of the game's menus: cloth with a gold hem, corded to a branch */
	a { position: absolute; left: -78px; top: calc(var(--len) + 20px); width: 156px; height: 188px; padding: 26px 14px 0; text-align: center; text-decoration: none; color: #fff3cf; line-height: 1.18; background: var(--cloth) 0 0 / 100% 100% no-repeat; image-rendering: pixelated; display: grid; justify-items: center; align-content: start; gap: 6px; text-shadow: 0 2px 0 #0b1f2299; }
	a::before { content: ''; position: absolute; left: -18px; top: -20px; width: 192px; height: 48px; background: url(/art/ui/rod.png) 0 0 / 100% 100% no-repeat; image-rendering: pixelated; }
	a img { width: 56px; height: 56px; image-rendering: pixelated; }
	strong { font: 700 1.32rem/1 var(--head); }
	span { font-size: 1.02rem; }
	a { transition: clip-path 620ms cubic-bezier(0.25, 0.8, 0.3, 1) calc(var(--i) * 70ms), filter 180ms; clip-path: inset(-24px -24px -4px); }
	.rolled a { clip-path: inset(-24px -24px 86%); }
	a:hover, a:focus-visible { filter: brightness(1.18); }
	li:hover, li:focus-within { z-index: 3; animation-play-state: paused; }
	@keyframes hang { from { rotate: calc(var(--lean) * -1 - 1.6deg); } to { rotate: calc(var(--lean) * -0.35 + 1.6deg); } }
	@media (max-width: 1180px) { .say { width: min(24rem, 44vw); } }
	@media (max-width: 1000px) {
		section { height: auto; padding: 0 var(--edge); background: linear-gradient(#3f86c8 40%, #2d6a35 74%); }
		.say { position: static; width: auto; }
		.paint { position: relative; left: 50% !important; top: 0 !important; margin: 0 0 1.4rem -808px; width: 1200px !important; height: 360px !important; }
		ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(164px, 1fr)); justify-items: center; gap: 40px 0; margin: 0 calc(var(--edge) * -1); margin-top: 1.6rem; padding: 34px 0 3.4rem; background: #1f5a2c; }
		li { position: static; animation: none; }
		li::before { display: none; }
		a { position: relative; left: 0; top: 0; }
		a::before { left: -10px; width: 176px; height: 44px; }
	}
	@media (prefers-reduced-motion: reduce) { li { animation: none; } }
</style>
