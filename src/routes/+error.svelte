<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>Not here | Windroot</title><meta name="robots" content="noindex" /></svelte:head>
<section>
	<div class="paint pixel" aria-hidden="true"></div>
	<h1>{page.status === 404 ? 'No road goes here' : 'Something broke'}</h1>
	<p>{page.status === 404 ? 'This page does not exist, or it was moved.' : 'Reload the page. If it happens again, come back in a little while.'}</p>
	<p><a class="plank" href="/">Back to the World Tree</a></p>
</section>

<style>
	section { position: relative; isolation: isolate; min-height: 72svh; display: grid; align-content: center; justify-items: start; padding: 3rem var(--edge); }
	.paint { position: absolute; inset: 0; z-index: -1; background: linear-gradient(#0a1512a0, #0a1512e0), url(/art/lands/frostpine.webp) 50% 100% / cover #0a1512; }
	h1 { margin-bottom: 0.8rem; }
</style>
