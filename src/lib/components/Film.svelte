<script lang="ts">
	// A video that loads only when someone asks for it.
	let { src, poster, name, note = '' }: { src: string; poster: string; name: string; note?: string } = $props();
	let on = $state(false);
	let video = $state<HTMLVideoElement>();
	$effect(() => { if (on && video) video.play().catch(() => {}); });
</script>

<figure>
	{#if on}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video bind:this={video} {src} {poster} controls playsinline></video>
	{:else}
		<button onclick={() => (on = true)} aria-label="Watch: {name}">
			<img src={poster} alt="" width="1920" height="1080" loading="lazy" />
			<span class="plank">Watch</span>
		</button>
	{/if}
	<figcaption><strong>{name}</strong>{#if note}<span>{note}</span>{/if}</figcaption>
</figure>

<style>
	figure { margin: 0; }
	video, button { display: block; width: 100%; aspect-ratio: 16 / 9; background: #0b1416; border: 0; padding: 0; position: relative; }
	button { overflow: hidden; outline-offset: 4px; }
	img { width: 100%; height: 100%; object-fit: cover; }
	.plank { position: absolute; left: clamp(1rem, 3vw, 2.2rem); bottom: clamp(1rem, 3vw, 2.2rem); }
	button:hover .plank { background: linear-gradient(#2f8077, #1c5a59); }
	figcaption { display: flex; flex-wrap: wrap; gap: 0 1rem; padding: 0.8rem 0; }
	figcaption strong { font-family: var(--head); font-size: var(--s1); }
</style>
