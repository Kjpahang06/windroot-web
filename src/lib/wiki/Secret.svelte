<script lang="ts">
	import { tick, type Snippet } from 'svelte';
	import { secretHint } from './words.ts';
	import { unfold } from './settle.ts';
	let { open = $bindable(false), children }: { open?: boolean; children: Snippet } = $props();
	let inside: HTMLElement;
	let closing = $state(false);
	let last = 0;

	// It opens and closes at a walking pace, so what stands below is pushed and not thrown.
	async function toggle(e: MouseEvent) {
		e.preventDefault();
		const mine = ++last;
		if (!open || closing) {
			closing = false;
			open = true;
			await tick();
			unfold(inside, true);
		} else {
			closing = true;
			await unfold(inside, false);
			if (mine !== last) return;
			open = closing = false;
		}
	}
</script>

<details class="secret" bind:open>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<summary onclick={toggle}><span>{secretHint}</span> <span class="say"><b class={{ off: open && !closing }}>Show it anyway</b><b class={{ off: !open || closing }}>Hide it again</b></span></summary>
	<div class="in" bind:this={inside}>{@render children()}</div>
</details>

<style>
	.secret { margin-top: 2.4rem; border-top: 2px dashed var(--rule); }
	summary { display: flex; flex-wrap: wrap; align-items: center; gap: 0.2rem 0.9rem; min-height: 44px; padding: 0.9rem 0; cursor: pointer; list-style: none; }
	summary::-webkit-details-marker { display: none; }
	.say { display: grid; }
	b { grid-area: 1 / 1; color: var(--wax); text-decoration: underline; text-underline-offset: 0.18em; }
	.off { visibility: hidden; }
	.in { overflow: clip; overflow-clip-margin: 12px; }
</style>
