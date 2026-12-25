<script lang="ts">
	import { wind, names } from '#lib/wind.svelte.ts';
	let dial: HTMLDivElement;
	let holding = false;
	let shown = $state(wind.dir * 45); // keeps turning the short way round

	$effect(() => {
		const want = wind.dir * 45;
		const step = ((want - (shown % 360) + 540) % 360) - 180;
		if (Math.abs(step) > 0.5) shown = shown + step;
	});

	function aim(e: PointerEvent) {
		const r = dial.getBoundingClientRect();
		const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
		if (Math.hypot(dx, dy) < r.width * 0.12) return false;
		wind.turn(Math.round((Math.atan2(dx, -dy) / Math.PI) * 4));
		return true;
	}
	function down(e: PointerEvent) {
		holding = true;
		dial.setPointerCapture(e.pointerId);
		if (!aim(e)) wind.turn(wind.dir + 1);
	}
	function key(e: KeyboardEvent) {
		const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Enter: 1, ' ': 1 }[e.key];
		if (!by) return;
		e.preventDefault();
		wind.turn(wind.dir + by);
	}
</script>

<div
	class="compass"
	bind:this={dial}
	role="slider"
	tabindex="0"
	aria-label="Wind direction"
	aria-valuemin={0}
	aria-valuemax={7}
	aria-valuenow={wind.dir}
	aria-valuetext="The wind blows {wind.name}"
	title="Turn the wind"
	onpointerdown={down}
	onpointermove={(e) => holding && aim(e)}
	onpointerup={() => (holding = false)}
	onpointercancel={() => (holding = false)}
	onkeydown={key}
>
	<svg viewBox="0 0 48 48" shape-rendering="crispEdges" aria-hidden="true">
		<circle cx="24" cy="24" r="22" fill="#0b1a1c" />
		<circle cx="24" cy="24" r="21" fill="none" stroke="#6b4a2c" stroke-width="3" />
		<circle cx="24" cy="24" r="21" fill="none" stroke="#a9773f" stroke-width="1" />
		{#each [0, 1, 2, 3, 4, 5, 6, 7] as i (i)}
			<g transform="rotate({i * 45} 24 24)">
				<rect x={i % 2 ? 23.5 : 23} y="5" width={i % 2 ? 1 : 2} height={i % 2 ? 2 : 3} fill={i === wind.dir ? '#f3bd55' : '#86e6da'} opacity={i === wind.dir ? 1 : 0.55} />
				<path d="M{i % 2 ? 20 : 27} 1h3v1h1v2h-3v-1h-1z" fill={i % 3 ? '#5f9a45' : '#d98a35'} />
			</g>
		{/each}
		<g class="leaf" style="transform:rotate({shown}deg)">
			<path d="M23 9h2v2h1v2h1v2h1v3h1v5h-1v3h-1v2h-1v2h-1v7h-2v-7h-1v-2h-1v-2h-1v-3h-1v-5h1v-3h1v-2h1v-2h1z" fill="#0b1a1c" />
			<path d="M24 10v2h1v2h1v2h1v3h1v4h-1v3h-1v2h-1v2h-1z" fill="#c8f7ef" />
			<path d="M24 10v2h-1v2h-1v2h-1v3h-1v4h1v3h1v2h1v2h1z" fill="#6fd6ca" />
			<path d="M23.5 14h1v22h-1z" fill="#2c7c78" />
		</g>
	</svg>
</div>

<style>
	.compass { position: fixed; right: max(0.8rem, env(safe-area-inset-right)); bottom: max(0.8rem, env(safe-area-inset-bottom)); z-index: 20; width: 96px; height: 96px; border-radius: 50%; cursor: grab; touch-action: none; filter: drop-shadow(0 4px 0 #0006); }
	.compass:active { cursor: grabbing; }
	.compass:focus-visible { border-radius: 50%; }
	svg { display: block; width: 100%; height: 100%; }
	.leaf { transform-origin: 24px 24px; transition: transform 420ms cubic-bezier(0.3, 1.5, 0.5, 1); }
	@media (max-width: 640px) { .compass { width: 68px; height: 68px; } }
	@media (prefers-reduced-motion: reduce) { .leaf { transition: none; } }
	@media print { .compass { display: none; } }
</style>
