<script lang="ts">
	// A creature or an elder where it lives: a window onto the painting of its land, with it standing in front.
	import type { Snippet } from 'svelte';
	let { land, at = 50, scale = 1, children, class: extra = '' }: { land: string; at?: number; scale?: number; children: Snippet; class?: string } = $props();
</script>

<span class="window pixel {extra}">
	<img class="land" src="/art/lands/{land}.webp" alt="" width={640} height={270} loading="lazy" decoding="async" draggable="false" style="--k:{scale};--at:{at}%" />
	<span class="stands">{@render children()}</span>
</span>

<style>
	.window { position: relative; display: grid; place-items: end center; overflow: hidden; background: var(--l0, var(--pine)); }
	.land { position: absolute; left: var(--at); bottom: 0; translate: calc(-1 * var(--at)) 0; width: calc(640px * var(--k)); height: calc(270px * var(--k)); max-width: none; image-rendering: pixelated; }
	.stands { position: relative; display: block; filter: drop-shadow(0 2px 0 #0006); }
</style>
