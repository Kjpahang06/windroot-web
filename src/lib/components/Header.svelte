<script lang="ts">
	// The bar at the top of every page. It stays there; over the title painting it is clear until you scroll.
	// On phones the links hang on the cloth banner of the game's own menu.
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	let { over = false }: { over?: boolean } = $props();
	const links = [['/', 'Home'], ['/story', 'Story'], ['/wiki', 'Wiki'], ['/trailers', 'Trailers'], ['/download', 'Download']];
	const here = (h: string) => page.url.pathname === h || (h !== '/' && page.url.pathname.startsWith(h + '/'));
	let y = $state(0);
	let menu = $state<HTMLDialogElement>();
	let open = $state(false);
	const clear = $derived(over && y < 40);
	function show() { menu?.showModal(); open = true; }
	function shut() { menu?.close(); }
	onNavigate(shut);
</script>

<svelte:window bind:scrollY={y} />

<header class={{ clear }}>
	<a class="logo" href="/" aria-label="Windroot, home" tabindex={clear ? -1 : undefined}><img src="/art/logo-s.webp" alt="" width="828" height="226" data-bare /></a>
	<nav aria-label="Main">
		{#each links as [href, name] (href)}<a {href} aria-current={here(href) ? 'page' : undefined}>{name}</a>{/each}
		<a class="plank small" href="/play" aria-current={here('/play') ? 'page' : undefined}>Play</a>
	</nav>
	<button class="burger" aria-label="Menu" aria-haspopup="dialog" aria-expanded={open} onclick={show}><i></i><i></i><i></i></button>
</header>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
<dialog bind:this={menu} aria-label="Menu" onclose={() => (open = false)} onclick={(e) => { if (e.target === menu) shut(); }}>
	<button class="burger x" aria-label="Close the menu" onclick={shut}><i></i><i></i><i></i></button>
	<div class="banner">
		<img class="rod pixel" src="/art/ui/menu-rod.png" alt="" width="628" height="128" data-bare />
		<nav aria-label="Menu">
			{#each [links[0], ['/play', 'Play'], ...links.slice(1)] as [href, name], i (href)}
				<a {href} aria-current={here(href) ? 'page' : undefined} style="--i:{i}" onclick={() => { if (here(href)) shut(); }}>{name}</a>
			{/each}
		</nav>
	</div>
</dialog>

<style>
	header { position: fixed; inset: 0 0 auto; z-index: 30; height: var(--bar); display: flex; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding: 0 var(--edge); isolation: isolate; }
	/* the solid bar, on a beam of the game's wood; it fades in behind the links */
	header::before { content: ''; position: absolute; inset: 0; z-index: -1; background: url(/art/ui/beam.png) 0 100% / 12px 15px repeat-x, linear-gradient(#0d2326, #0d2326) 0 0 / 100% calc(100% - 9px) no-repeat; image-rendering: pixelated; transition: opacity 260ms; }
	header::after { content: ''; position: absolute; inset: 0 0 -2.6rem; z-index: -2; background: linear-gradient(#071a2bb3, transparent); opacity: 0; transition: opacity 260ms; pointer-events: none; }
	.clear::before { opacity: 0; }
	.clear::after { opacity: 1; }
	.logo { flex: none; transition: opacity 260ms, translate 260ms; }
	.logo img { width: 158px; height: auto; margin-top: -4px; }
	.clear .logo { opacity: 0; translate: 0 -10px; pointer-events: none; }
	header nav { display: flex; align-items: center; gap: 0.2rem 1.7rem; margin-top: -8px; font: 700 var(--s0) / 1 var(--head); }
	header nav a:not(.plank) { position: relative; text-decoration: none; padding: 0.9rem 0.1rem 0.8rem; color: #fff6dc; text-shadow: 0 2px 0 #0b1f22aa; }
	/* a breath of wind under the link you point at, a gold one under the page you are on */
	header nav a:not(.plank)::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0.35rem; height: 3px; background: var(--gust); scale: 0 1; transform-origin: 0 50%; transition: scale 240ms cubic-bezier(0.3, 0.7, 0.2, 1); }
	header nav a:not(.plank):hover::after { scale: 1 1; }
	header nav a[aria-current]:not(.plank)::after { background: var(--gold); scale: 1 1; }
	.plank.small { min-height: 2.9rem; padding: 0.55rem 1.5rem 0.65rem; }

	.burger { display: none; place-content: center; gap: 6px; width: 56px; height: 52px; padding: 0; background: linear-gradient(#1e3a36, #1e3a36) 50% / calc(100% - 20px) calc(100% - 20px) no-repeat; border: 1px solid transparent; border-image: url(/art/ui/plank.png) 27 fill / 24px / 0 stretch; image-rendering: pixelated; }
	.burger i { display: block; width: 24px; height: 4px; background: #fff3cf; box-shadow: 0 2px 0 #0b1f22; }
	.burger:active { translate: 0 2px; }

	dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: none; overflow: hidden auto; opacity: 0; transition: opacity 260ms, display 260ms allow-discrete, overlay 260ms allow-discrete; }
	dialog[open] { opacity: 1; }
	dialog::backdrop { background: #06171ad9; opacity: 0; transition: opacity 260ms, display 260ms allow-discrete, overlay 260ms allow-discrete; }
	dialog[open]::backdrop { opacity: 1; }
	.x { display: grid; position: absolute; right: var(--edge); top: calc((var(--bar) - 9px - 52px) / 2); }
	.x i { grid-area: 1 / 1; rotate: 45deg; box-shadow: none; }
	.x i:nth-child(2) { rotate: -45deg; }
	.x i:nth-child(3) { display: none; }
	.banner { position: relative; width: min(82vw, 21rem); margin: calc(var(--bar) + 1.6rem) auto 2rem; }
	.rod { position: absolute; left: -7%; top: -36px; width: 114%; max-width: none; height: auto; z-index: 1; }
	.banner nav { display: grid; padding: 34px 26px 84px; border: 1px solid transparent; border-image: url(/art/ui/menu-cloth.png) 28 28 80 28 fill / 28px 28px 70px / 0 stretch; image-rendering: pixelated; clip-path: inset(0); transition: clip-path 420ms cubic-bezier(0.25, 0.8, 0.3, 1); }
	.banner a { display: flex; align-items: center; min-height: 58px; padding: 0 18px 4px; font: 700 1.85rem / 1 var(--head); color: #f4e8c6; text-decoration: none; text-shadow: 0 3px 0 #0b1f22; background: url(/art/ui/menu-lit.png) 0 50% / 0 100% no-repeat; transition: background-size 220ms, translate 300ms calc(var(--i) * 35ms), opacity 300ms calc(var(--i) * 35ms); }
	.banner a[aria-current], .banner a:hover, .banner a:active { background-size: 100% 100%; color: #fff; }
	@starting-style {
		dialog[open], dialog[open]::backdrop { opacity: 0; }
		dialog[open] .banner nav { clip-path: inset(0 0 100%); }
		dialog[open] .banner a { translate: -22px 0; opacity: 0; }
	}
	@media (max-width: 760px) {
		header nav { display: none; }
		.burger { display: grid; }
		header .burger { margin-top: -8px; margin-right: -4px; }
		.logo img { width: 142px; }
	}
	@media (prefers-reduced-motion: reduce) { header::before, header::after, .logo, dialog, dialog::backdrop, .banner nav, .banner a, header nav a::after { transition: none !important; } }
</style>
