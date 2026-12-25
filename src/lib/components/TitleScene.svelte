<script lang="ts">
	// The game's title painting, laid out the way the game does it: 480 x 270 at heart, more meadow on wide screens, more sky on tall ones.
	import { wind } from '#lib/wind.svelte.ts';
	const W = 480, H = 270;
	// x, y of the feet and which hero; the back row first
	const stand = [[236, 227, 1], [266, 224, 3], [301, 228, 5], [331, 225, 7], [367, 226, 8], [402, 223, 10], [433, 227, 12], [466, 229, 14], [218, 250, 0], [285, 248, 4], [315, 251, 6], [383, 249, 9], [449, 250, 13], [418, 252, 11], [250, 253, 2], [352, 254, 15]];
	let vw = $state(0), vh = $state(0);
	const lay = $derived.by(() => {
		const shape = (vw || 1440) / (vh || 810);
		let w: number, h: number;
		if (shape >= W / H) { w = Math.min(H * shape, 745); h = w / shape; }
		else { const k = Math.min(1, Math.max(0, (shape - 4 / 3) / (W / H - 4 / 3))); h = Math.min((300 + (H - 300) * k) * Math.max(1, 4 / 3 / shape), 355); w = h * shape; }
		const more = w - W, tall = shape < 1;
		const x = more > 0 ? -0.2 * more : tall ? 350 - w / 2 : -more;
		const y = h > H ? (h - H) * -0.6 : (H - h) * 0.7;
		const foot = y + h;
		const few = w < 200 ? [1, 3, 6, 9, 11, 14] : null;
		const first = 218, last = 466, right = Math.min(last, x + w - 14), left = tall ? x + 14 : Math.min(Math.max(x + 0.46 * w, right - (last - first)), 262);
		const heroes = stand.map(([sx, sy, c], i) => ({ x: Math.round(left + ((sx - first) / (last - first)) * (right - left)) - 32, y: Math.round(sy - 50 + Math.max(0, foot - 270)), c })).filter((_, i) => !few || few.includes(i));
		return { x, y, w, h, foot, heroes, oak: !tall && w > 330, big: (vw || 1440) / w };
	});
</script>

<div class="scene pixel" bind:clientWidth={vw} bind:clientHeight={vh} aria-hidden="true" style="--sway:{wind.x}">
	<div class={["world", { set: vw > 0 }]} style="transform:scale({lay.big}) translate({-lay.x}px,{-lay.y}px)">
		<img class="back" src="/art/title/back.webp" alt="" width="766" height="360" fetchpriority="high" />
		<img class="crown" src="/art/title/front.webp" alt="" width="255" height="167" />
		<i class="glow"></i>
		{#if lay.oak}<img class="oak" src="/art/title/oak.webp" alt="" width="150" height="236" style="left:{lay.x}px;top:{lay.foot - 235}px" />{/if}
		{#each lay.heroes as h (h.c)}<i class="hero" style="left:{h.x}px;top:{h.y}px;background-position:{-(h.c % 8) * 64}px {h.c < 8 ? 0 : -64}px;animation-delay:{-h.c * 0.37}s"></i>{/each}
		<img class="fringe" src="/art/title/fringe.webp" alt="" width="766" height="14" style="top:{lay.foot - 13}px" />
	</div>
</div>

<style>
	.scene { position: absolute; inset: 0; overflow: hidden; background: #8ec8e6; }
	.world { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-origin: 0 0; }
	.world > * { position: absolute; max-width: none; }
	/* the picture is laid out for a wide window first; a tall one waits a moment for its own */
	@media (max-aspect-ratio: 1/1) { .world { opacity: 0; } .world.set { opacity: 1; transition: opacity 260ms; } }
	.back { left: -60px; top: -60px; }
	.crown { left: 225px; top: 3px; transform-origin: 50% 100%; animation: sway 7s ease-in-out infinite; }
	.oak { transform-origin: 40% 100%; }
	.hero { width: 64px; height: 64px; background: url(/art/title/heroes.webp); animation: breathe 2.6s steps(2) infinite; }
	.fringe { left: -60px; }
	.glow { left: 312px; top: 128px; width: 76px; height: 60px; background: radial-gradient(#8effdc99, transparent 65%); animation: pulse 3.6s ease-in-out infinite; }
	@keyframes sway { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(calc(var(--sway) * 1.6px)); } }
	@keyframes breathe { 50% { transform: translateY(1px); } }
	@keyframes pulse { 50% { opacity: 0.45; } }
	@media (prefers-reduced-motion: reduce) { .world > * { animation: none; } }
</style>
