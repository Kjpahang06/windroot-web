<script lang="ts">
	// A root down the side of the page: where you are between the sky and the ground.
	let { stops }: { stops: [string, string][] } = $props();
	let at = $state(0);
	$effect(() => {
		const all = stops.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
		const look = () => { let n = 0; for (let i = 0; i < all.length; i++) if (all[i].getBoundingClientRect().top < innerHeight * 0.45) n = i; at = n; };
		look(); addEventListener('scroll', look, { passive: true }); addEventListener('resize', look);
		return () => { removeEventListener('scroll', look); removeEventListener('resize', look); };
	});
</script>

<nav aria-label="On this page" style="--n:{stops.length};--at:{at}">
	<i class="root" aria-hidden="true"></i>
	<img class="seed pixel" src="/art/bits/seed.webp" alt="" width="22" height="24" />
	{#each stops as [id, name], i (id)}<a href="#{id}" aria-current={i === at ? 'true' : undefined}><span>{name}</span></a>{/each}
</nav>

<style>
	nav { --step: 46px; position: fixed; left: 14px; top: 50%; translate: 0 -50%; z-index: 15; display: grid; width: 44px; }
	.root { position: absolute; left: 20px; top: 12px; bottom: 12px; width: 4px; background: repeating-linear-gradient(#6d4a2a 0 6px, #8a6238 6px 12px); box-shadow: 0 0 0 2px #1a120b; }
	.seed { position: absolute; left: 0; top: calc(var(--at) * var(--step) + 1px); width: 44px; height: 48px; margin-top: -1px; transition: top 380ms cubic-bezier(0.3, 1.3, 0.5, 1); filter: drop-shadow(0 0 7px #8effdc); pointer-events: none; }
	a { height: var(--step); display: grid; place-items: center; position: relative; }
	a::before { content: ''; width: 12px; height: 12px; background: #a9773f; box-shadow: 0 0 0 3px #1a120b; rotate: 45deg; }
	a:hover::before { background: var(--gust); }
	a[aria-current]::before { opacity: 0; }
	span { position: absolute; left: 46px; white-space: nowrap; padding: 0.35rem 0.8rem 0.45rem; background: #0b1f22e6; color: #fff3cf; font: 700 1.05rem/1 var(--head); opacity: 0; translate: -6px 0; transition: opacity 160ms, translate 160ms; pointer-events: none; }
	a:hover span, a:focus-visible span { opacity: 1; translate: 0 0; }
	@media (max-width: 1100px), (max-height: 520px) { nav { display: none; } }
	@media (prefers-reduced-motion: reduce) { .seed { transition: none; } }
</style>
