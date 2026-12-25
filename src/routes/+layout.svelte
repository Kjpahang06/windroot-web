<script lang="ts">
	import '../app.css';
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

<a class="skip" href="#main">Skip to the page</a>
<Header over={home} />
<main id="main" class={{ under: !home }}>{@render children()}</main>
<Footer />
<Leaves behind={page.url.pathname.startsWith('/wiki')} />
<Compass />
<LeafSweep />

<style>
	/* the bar at the top lies over the page */
	.under { padding-top: var(--bar); }
</style>
