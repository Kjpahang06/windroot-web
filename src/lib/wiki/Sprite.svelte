<script lang="ts">
	// One row of a sheet, enlarged by a whole number. "hover" plays only while someone points at it (or at the link round it).
	let {
		src, w, h, frames, cols = frames, rows = 1, row = 0, scale = 2, seconds = 1.2, alt = '', play = 'always', lazy = true, tone = ''
	}: {
		src: string; w: number; h: number; frames: number; cols?: number; rows?: number; row?: number; scale?: number;
		seconds?: number; alt?: string; play?: 'always' | 'hover' | 'never'; lazy?: boolean; tone?: string;
	} = $props();
</script>

<span class="sprite pixel {play}" style="width:{w * scale}px;height:{h * scale}px;{tone}">
	<img
		{src} {alt} width={w * cols * scale} height={h * rows * scale} loading={lazy ? 'lazy' : 'eager'} decoding="async" draggable="false"
		style="top:{-row * h * scale}px;--go:{-w * frames * scale}px;animation-duration:{seconds}s;animation-timing-function:steps({frames})"
	/>
</span>

<style>
	.sprite { display: inline-block; position: relative; overflow: hidden; vertical-align: bottom; flex: none; }
	img { position: absolute; left: 0; max-width: none; image-rendering: pixelated; }
	.always img, .hover:hover img { animation-name: walk; animation-iteration-count: infinite; }
	:global(a:hover) .hover img, :global(a:focus-visible) .hover img { animation-name: walk; animation-iteration-count: infinite; }
	@keyframes walk { to { transform: translateX(var(--go)); } }
	:global(.still) img { animation-name: none !important; }
	@media (prefers-reduced-motion: reduce) { .sprite img { animation-name: none !important; } }
</style>
