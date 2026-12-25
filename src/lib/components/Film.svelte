<script lang="ts">
	// A video that loads only when someone asks for it. Poster and video share one box, so nothing moves.
	let { src, poster, name, note = '' }: { src: string; poster: string; name: string; note?: string } = $props();
	let on = $state(false);
	let ready = $state(false); // there is a picture to show
	let failed = $state(false);
	let video = $state<HTMLVideoElement>();
	function watch() { failed = ready = false; on = true; }
	$effect(() => {
		if (!on || !video) return;
		video.focus({ preventScroll: true });
		video.play().catch(() => {});
	});
	// one film at a time
	function hush() { for (const v of document.querySelectorAll('video')) if (v !== video) v.pause(); }
</script>

<figure>
	<div class={['box', { ready }]}>
		<img src={poster} alt="" width="1280" height="720" loading="lazy" />
		{#if on}
			<!-- svelte-ignore a11y_media_has_caption -->
			<video bind:this={video} {src} controls playsinline aria-label={name} onloadeddata={() => (ready = true)} onplay={hush} onerror={() => { on = false; failed = true; }}></video>
		{/if}
		{#if !ready}
			<button onclick={watch} disabled={on} aria-label="{on ? 'Loading' : 'Watch'}: {name}">
				<span class="plank"><span class={{ off: on }}>Watch</span><span class={['load', { off: !on }]}>Loading</span></span>
			</button>
		{/if}
	</div>
	<figcaption><strong>{name}</strong><span role="status">{failed ? 'The video did not load. Check the connection and try again.' : note}</span></figcaption>
</figure>

<style>
	figure { margin: 0; }
	.box { position: relative; aspect-ratio: 16 / 9; background: #0b1416; overflow: hidden; }
	.box > * { position: absolute; inset: 0; width: 100%; height: 100%; }
	img { object-fit: cover; }
	video { display: block; background: #0b1416; opacity: 0; transition: opacity 350ms; }
	.ready video { opacity: 1; }
	button { border: 0; padding: 0; background: none; outline-offset: -6px; }
	button:disabled { cursor: progress; }
	.plank { position: absolute; left: clamp(1rem, 3vw, 2.2rem); bottom: clamp(1rem, 3vw, 2.2rem); display: grid; place-items: center; }
	.plank span { grid-area: 1 / 1; transition: opacity 200ms; }
	.off { opacity: 0; }
	.load:not(.off) { animation: breathe 1.4s ease-in-out infinite alternate; }
	@keyframes breathe { to { opacity: 0.45; } }
	button:hover .plank { filter: brightness(1.18); }
	figcaption { display: flex; flex-wrap: wrap; gap: 0 1rem; padding: 0.8rem 0; }
	figcaption strong { font-family: var(--head); font-size: var(--s1); }
	@media (prefers-reduced-motion: reduce) { video, .plank span { transition: none; } .load:not(.off) { animation: none; } }
</style>
