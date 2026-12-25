<script lang="ts">
	import '../app.css';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { wind } from '#lib/wind.svelte.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Leaves from '#lib/components/Leaves.svelte';
	import Compass from '#lib/components/Compass.svelte';
	let { children } = $props();
	const home = $derived(page.url.pathname === '/');

	// Pages are blown away in the direction of the wind, where the browser can do it.
	onNavigate((n) => {
		if (!document.startViewTransition || n.from?.url.pathname === n.to?.url.pathname) return;
		document.documentElement.style.setProperty('--wx', String(wind.x));
		document.documentElement.style.setProperty('--wy', String(wind.y));
		return new Promise((go) => {
			document.startViewTransition(async () => { go(); await n.complete; });
		});
	});
</script>

<a class="skip" href="#main">Skip to the page</a>
<Header over={home} />
<main id="main">{@render children()}</main>
<Footer />
<Leaves behind={page.url.pathname.startsWith('/wiki')} />
<Compass />
