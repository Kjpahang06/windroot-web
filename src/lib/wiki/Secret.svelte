<script lang="ts">
	import type { Snippet } from 'svelte';
	import { secretHint } from './words.ts';
	let { open = $bindable(false), children }: { open?: boolean; children: Snippet } = $props();
</script>

<details class="secret" bind:open>
	<summary><span>{secretHint}</span> <b class="shut">Show it anyway</b><b class="open">Hide it again</b></summary>
	{@render children()}
</details>

<style>
	.secret { margin-top: 2.4rem; border-top: 2px dashed var(--rule); }
	summary { display: flex; flex-wrap: wrap; align-items: center; gap: 0.2rem 0.9rem; min-height: 44px; padding: 0.9rem 0; cursor: pointer; list-style: none; }
	summary::-webkit-details-marker { display: none; }
	b { color: var(--wax); text-decoration: underline; text-underline-offset: 0.18em; }
	.open { display: none; }
	[open] > summary .shut { display: none; }
	[open] > summary .open { display: inline; }
</style>
