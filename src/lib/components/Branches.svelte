<script lang="ts">
	// Everything in the game, tied to the World Tree the way people used to tie their ribbons. The wind moves them.
	import { wind } from '#lib/wind.svelte.ts';
	// x, y: where on the painting the string is tied (its own pixels); len: how far it hangs
	const ribbons = [
		{ n: 16, name: 'heroes', href: '/wiki/heroes', pic: '/art/skills/galeblade-3.webp', c: '#2b8f86', x: 492, y: 113, len: 34, text: 'Each fights by a rule of their own' },
		{ n: 10, name: 'lands', href: '/wiki/lands', pic: '/art/lands/canopy-s.webp', c: '#4d8a3a', x: 520, y: 116, len: 78, text: 'Each does something else with the wind' },
		{ n: 10, name: 'elders', href: '/wiki/elders', pic: '/art/bits/GateBoss.webp', c: '#8f3430', x: 548, y: 122, len: 22, text: 'The last fight of every land' },
		{ n: 50, name: 'creatures', href: '/wiki/creatures', pic: '/art/bits/GateElite.webp', c: '#b0672a', x: 573, y: 126, len: 66, text: 'Some of them only want soup' },
		{ n: 42, name: 'blessings', href: '/wiki/blessings', pic: '/art/blessings/heart-of-the-storm.webp', c: '#5b57a8', x: 640, y: 126, len: 66, text: 'Six elements that mix' },
		{ n: 25, name: 'relics', href: '/wiki/relics', pic: '/art/relics/wind-chime.webp', c: '#a27a22', x: 665, y: 122, len: 22, text: 'Small treasures that last a run' },
		{ n: 20, name: 'traits', href: '/wiki/traits', pic: '/art/traits/glass-seed.webp', c: '#7a3f7c', x: 694, y: 118, len: 78, text: 'One gift and one price' },
		{ n: 11, name: 'chapters', href: '/story', pic: '/art/bits/MenuCodex.webp', c: '#2f6b8f', x: 722, y: 112, len: 34, text: 'One story, two ways to end it' }
	];
	let w = $state(0), h = $state(0);
	// the part of the painting that shows: the tree in the middle
	const k = $derived(Math.max((w || 1440) / 560, (h || 760) / 262));
	const left = $derived((w || 1440) / 2 - 606 * k), top = $derived((h || 760) - 270 * k);
</script>

<section aria-labelledby="all-h" bind:clientWidth={w} bind:clientHeight={h} style="--lean:{wind.x * 7}deg;--k:{k}px">
	<img class="paint pixel" src="/art/lands/bloom.webp" alt="" width="900" height="270" loading="lazy" style="width:{900 * k}px;height:{270 * k}px;left:{left}px;top:{top}px" />
	<div class="say">
		<h2 id="all-h">Tied to the branches</h2>
		<p>People used to tie ribbons here, and ask for one more year. These hold everything there is to know about the game.</p>
	</div>
	<ul>
		{#each ribbons as r, i (r.name)}
			<li style="--x:{left + r.x * k}px;--y:{top + r.y * k}px;--len:{r.len * k}px;--c:{r.c};--d:{-i * 0.7}s">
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
	li::before { content: ''; position: absolute; left: -2px; top: 0; width: 4px; height: var(--len); background: #2f3d1e; }
	a { position: absolute; left: -76px; top: var(--len); width: 152px; min-height: 196px; padding: 14px 10px 34px; text-align: center; text-decoration: none; color: #fff8e4; line-height: 1.2; background: linear-gradient(#ffffff2e, #0000 14%), var(--c); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 20px), 0 100%); display: grid; justify-items: center; align-content: start; gap: 7px; text-shadow: 0 1px 0 #0007; }
	a img { width: 63px; height: 63px; image-rendering: pixelated; }
	strong { font: 700 1.32rem/1 var(--head); }
	span { font-size: 1.02rem; }
	a:hover, a:focus-visible { background: linear-gradient(#ffffff4d, #ffffff14 30%), var(--c); }
	a:focus-visible { outline: 0; box-shadow: inset 0 0 0 5px var(--gold); }
	li:hover, li:focus-within { z-index: 3; animation-play-state: paused; }
	@keyframes hang { from { rotate: calc(var(--lean) * -1 - 1.6deg); } to { rotate: calc(var(--lean) * -0.35 + 1.6deg); } }
	@media (max-width: 1180px) { a { width: 132px; left: -66px; } .say { width: min(24rem, 44vw); } }
	@media (max-width: 1000px) {
		section { height: auto; padding: 3rem var(--edge) 0; background: linear-gradient(#3f86c8 40%, #2d6a35 74%); }
		.say { position: static; width: auto; }
		.paint { position: relative; left: 50% !important; top: 0 !important; margin: 1rem 0 0 -808px; width: 1200px !important; height: 360px !important; }
		ul { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 0 calc(var(--edge) * -1); padding: 14px var(--edge) 3.4rem; background: #1f5a2c; }
		li { position: static; animation: none; }
		li::before { display: none; }
		a { position: static; width: auto; min-height: 0; height: 100%; grid-template-columns: 48px 1fr; justify-items: start; text-align: left; clip-path: none; padding: 12px; align-items: center; column-gap: 12px; row-gap: 2px; }
		a img { width: 48px; height: 48px; grid-row: span 2; }
	}
	@media (max-width: 460px) { ul { grid-template-columns: 1fr; } }
	@media (prefers-reduced-motion: reduce) { li { animation: none; } }
</style>
