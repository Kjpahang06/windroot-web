<script lang="ts">
	// A hero in close-up: breathes, and blinks now and then.
	let { id, alt = '', scale = 3 }: { id: string; alt?: string; scale?: number } = $props();
</script>

<span class="portrait pixel" style="--k:{scale}">
	<span class="lids"><img src="/art/heroes/{id}.webp" {alt} width={896} height={208} draggable="false" /></span>
</span>

<style>
	.portrait { display: block; position: relative; overflow: hidden; width: calc(112px * var(--k)); height: calc(104px * var(--k)); }
	.lids { position: absolute; inset: 0 auto auto 0; animation: blink 4.3s step-end infinite; }
	img { max-width: none; width: calc(896px * var(--k)); height: calc(208px * var(--k)); animation: breathe 1.6s steps(8) infinite; image-rendering: pixelated; }
	@keyframes breathe { to { transform: translateX(-100%); } }
	@keyframes blink { 0% { transform: none; } 56% { transform: translateY(-50%); } 59.5% { transform: none; } 92% { transform: translateY(-50%); } 95.5% { transform: none; } }
	:global(.still) .lids, :global(.still) img { animation: none; }
	@media (prefers-reduced-motion: reduce) { .lids, img { animation: none; } }
</style>
