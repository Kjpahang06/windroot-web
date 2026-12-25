<script lang="ts">
	// The pop-up for a whole picture: over the page, in a frame of branches, with the others a step away.
	let { pictures, label }: { pictures: { src: string; alt: string; name?: string; text?: string }[]; label: string } = $props();
	let at = $state(0);
	let under = $state(-1); // the picture before, below the one that fades in
	let want = 0;
	let box = $state<HTMLDialogElement>();
	const kept = new Map<string, HTMLImageElement>();
	function fetchPic(i: number) {
		const src = pictures[(i + pictures.length) % pictures.length].src;
		let pic = kept.get(src);
		if (!pic) { pic = new Image(); pic.src = src; kept.set(src, pic); }
		return pic.decode().catch(() => {});
	}
	function near() { fetchPic(want + 1); fetchPic(want - 1); }
	export function open(i: number) { want = at = i; under = -1; box?.showModal(); near(); }
	// the new picture comes in only when it is whole
	async function turn(by: number) {
		const next = (want = (want + by + pictures.length) % pictures.length);
		await fetchPic(next);
		if (next !== want || next === at) return;
		under = at;
		at = next;
		near();
	}
	function key(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') turn(1);
		else if (e.key === 'ArrowLeft') turn(-1);
		else return;
		e.preventDefault();
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
<dialog bind:this={box} aria-label={label} onkeydown={key} onclick={(e) => { if (e.target === box) box?.close(); }}>
	<div class="pic">
		{#if under >= 0}<img src={pictures[under].src} alt="" width="1920" height="1080" />{/if}
		{#key at}<img class={{ new: under >= 0 }} src={pictures[at].src} alt={pictures[at].alt} width="1920" height="1080" />{/key}
	</div>
	<div class="bar">
		<button class="plank small quiet" onclick={() => turn(-1)}>Back</button>
		<p aria-live="polite">{#if pictures[at].name}<strong>{pictures[at].name}</strong>{/if}{pictures[at].text ?? pictures[at].alt}</p>
		<button class="plank small" onclick={() => turn(1)}>Next</button>
		<button class="plank small quiet" onclick={() => box?.close()}>Close</button>
	</div>
</dialog>

<style>
	img { display: block; width: 100%; height: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
	dialog { border: 1px solid transparent; border-image: url(/art/ui/frame.png) 27 / 27px / 0 stretch; image-rendering: pixelated; overflow: visible; padding: 11px; background: #0b1416 padding-box; color: var(--parch); width: min(96vw, calc((100svh - 7.5rem) * 16 / 9)); max-width: none; opacity: 0; scale: 0.96; transition: opacity 240ms, scale 240ms cubic-bezier(0.2, 0.8, 0.2, 1), display 240ms allow-discrete, overlay 240ms allow-discrete; }
	dialog[open] { opacity: 1; scale: 1; }
	dialog::backdrop { background: #050c0ee6; opacity: 0; transition: opacity 240ms, display 240ms allow-discrete, overlay 240ms allow-discrete; }
	dialog[open]::backdrop { opacity: 1; }
	@starting-style {
		dialog[open] { opacity: 0; scale: 0.96; }
		dialog[open]::backdrop { opacity: 0; }
	}
	.pic { display: grid; aspect-ratio: 16 / 9; background: #0b1416; }
	.pic img { grid-area: 1 / 1; min-width: 0; min-height: 0; }
	.new { animation: arrive-here 260ms ease-out both; }
	@keyframes arrive-here { from { opacity: 0; } }
	.bar { display: flex; align-items: center; gap: 0.4rem 0.8rem; padding: 0.4rem 0.7rem; }
	/* room for two lines, so a longer caption never moves the buttons */
	.bar p { flex: 1; margin: 0; max-width: none; min-height: 2.5em; display: grid; place-content: center; text-align: center; line-height: 1.25; }
	.bar strong { display: block; font: 700 1.4rem / 1.1 var(--head); color: #fff3cf; }
	@media (max-width: 760px) {
		.bar { flex-wrap: wrap; justify-content: space-between; gap: 0.2rem 0.3rem; }
		.bar p { order: -1; flex-basis: 100%; margin-top: 0.4rem; font-size: 1.08rem; min-height: 4.4em; }
	}
	@media (prefers-reduced-motion: reduce) { dialog, dialog::backdrop { transition: none; } .new { animation: none; } }
</style>
