<script lang="ts">
	import '../app.css';
	import head from '@fontsource/alegreya-sc/files/alegreya-sc-latin-700-normal.woff2?url';
	import body from '@fontsource/alegreya/files/alegreya-latin-400-normal.woff2?url';
	import { page } from '$app/state';
	import { watchPictures } from '#lib/loading.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Leaves from '#lib/components/Leaves.svelte';
	import LeafSweep from '#lib/components/LeafSweep.svelte';
	import Compass from '#lib/components/Compass.svelte';
	let { children } = $props();
	const home = $derived(page.url.pathname === '/');

	$effect(() => watchPictures());
</script>

<svelte:head>
	{#each [head, body] as f (f)}<link rel="preload" as="font" type="font/woff2" href={f} crossorigin="anonymous" />{/each}
</svelte:head>

<a class="skip" href="#main">Skip to the page</a>
<Header over={home} />
<main id="main" class={{ under: !home }}>{@render children()}</main>
<Footer />
<!-- the game has leaves and a compass of its own -->
{#if page.url.pathname !== '/play'}
	<Leaves behind={page.url.pathname.startsWith('/wiki')} />
	<Compass />
{/if}
<LeafSweep />

<style>
	/* the bar at the top lies over the page */
	.under { padding-top: var(--bar); }
</style>
