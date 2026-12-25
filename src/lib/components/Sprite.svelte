<script lang="ts">
	// One row of a sheet, played in steps. scale must be a whole number so the pixels stay square.
	let { src, w, h = w, frames, cols = frames, rows = 1, row = 0, scale = 3, seconds = 1, label = '', flip = false, still = false }: {
		src: string; w: number; h?: number; frames: number; cols?: number; rows?: number; row?: number; scale?: number; seconds?: number; label?: string; flip?: boolean; still?: boolean;
	} = $props();
</script>

<span
	class={['sprite', { flip, still }]}
	role={label ? 'img' : undefined}
	aria-label={label || undefined}
	aria-hidden={label ? undefined : 'true'}
	style="--w:{w * scale}px;--h:{h * scale}px;--row:{-row * h * scale}px;--end:{-frames * w * scale}px;--n:{frames};--s:{seconds}s;background-image:url({src});background-size:{cols * w * scale}px {rows * h * scale}px"
></span>

<style>
	.sprite { display: inline-block; flex: none; width: var(--w); height: var(--h); background-repeat: no-repeat; background-position: 0 var(--row); image-rendering: pixelated; animation: play var(--s) steps(var(--n)) infinite; }
	.flip { scale: -1 1; }
	.still { animation: none; }
	@keyframes play { to { background-position-x: var(--end); } }
	@media (prefers-reduced-motion: reduce) { .sprite { animation: none; } }
</style>
