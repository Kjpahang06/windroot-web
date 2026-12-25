<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import { site } from '#lib/site.ts';
</script>

<Head title="Download Windroot for Android and Windows" text="Get Windroot for your Android phone or tablet, or for Windows." />

<div class="wrap">
	<h1>Take it with you</h1>
	<img class="phone" src="/art/phone.webp" alt="Windroot on a phone, with its title screen" width="1200" height="554" />
	<section>
		<h2>Android</h2>
		{#if site.apk}
			<a class="plank" href={site.apk.href}>Download the APK</a>
			<p>{site.apk.size}, for phones and tablets with Android 7.1 or newer and a 64 bit processor.</p>
			<h3>How to install it</h3>
			<ol>
				<li>Open the file when it has finished downloading.</li>
				<li>Your phone asks whether your browser may install apps. Allow it for this once.</li>
				<li>Tap Install. You can turn the permission off again afterwards.</li>
			</ol>
			<p>Your phone warns about every app that does not come from a store. Only download Windroot from this site or from its itch.io page.</p>
		{:else}<p>The Android version is not ready yet. The <a href="/play">browser version</a> runs on phones today.</p>{/if}
	</section>
	<section>
		<h2>Windows</h2>
		{#if site.windows}
			<a class="plank" href={site.windows.href}>Download for Windows</a>
			<p>{site.windows.size}. Unpack the folder anywhere and open Windroot.exe.</p>
		{:else}<p>The Windows version comes with the itch.io page. Until then you can <a href="/play">play in your browser</a>.</p>{/if}
	</section>
	<section>
		<h2>iPhone and iPad</h2>
		<p>Play it in Safari: open <a href="/play">the game</a>, then use Share and Add to Home Screen, and it opens like an app.</p>
	</section>
</div>

<style>
	.wrap { max-width: 60rem; padding: clamp(2rem, 5vw, 4rem) var(--edge) 5rem; }
	.phone { width: 100%; height: auto; background: #17403c; margin-top: 2rem; border: 10px solid #0a1214; box-shadow: 0 0 0 2px #40605c; border-radius: 26px; }
	section { margin-top: 3rem; }
	h2 { font-size: var(--s2); margin-bottom: 0.9rem; }
	h3 { margin: 1.4rem 0 0.5rem; }
	ol { margin: 0 0 1em; padding-left: 1.4em; max-width: 60ch; }
	li { margin-bottom: 0.35em; }
</style>
