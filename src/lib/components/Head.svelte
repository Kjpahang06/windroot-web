<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';
	let { title, text, picture = '/art/share.jpg' }: { title: string; text: string; picture?: string } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={text} />
	<link rel="canonical" href={site.url + page.url.pathname} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={text} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={site.url + page.url.pathname} />
	<meta property="og:image" content={site.url + picture} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
