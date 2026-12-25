<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import { site } from '#lib/site.ts';
</script>

<Head title="Download Windroot for Android and Windows" text="Get Windroot for your Android phone or tablet, or for Windows." />

<div class="wrap">
	<h1>Take it with you</h1>

	<section>
		<div class="device">
			<div class="laptop">
				<img src="/art/on-laptop.webp" alt="Windroot on a laptop: Windwright raises the Great Mill" width="1280" height="720" />
				<span class="base"></span>
			</div>
		</div>
		<div class="text">
			<h2>Windows</h2>
			{#if site.windows}
				<a class="plank" href={site.windows.href} download>Download for Windows</a>
				<p>{site.windows.size}, for Windows 10 and 11, 64 bit.</p>
				<h3>How to start it</h3>
				<ol>
					<li>Right click the zip file and choose Extract All.</li>
					<li>Open the new folder and start Windroot.exe.</li>
					<li>If Windows says it protected your PC, choose More info, then Run anyway.</li>
				</ol>
				<p class="note">Windows shows that message for new games that have no paid certificate yet.</p>
			{:else}<p>The Windows version is not ready yet. Until then you can <a href="/play">play in your browser</a>.</p>{/if}
		</div>
	</section>

	<section class="turned">
		<div class="device">
			<img class="phone" src="/art/phone.webp" alt="Windroot on a phone, with its title screen" width="1200" height="554" loading="lazy" />
		</div>
		<div class="text">
			<h2>Android</h2>
			{#if site.apk}
				<a class="plank" href={site.apk.href} download>Download the APK</a>
				<p>{site.apk.size}, for phones and tablets with Android 7.1 or newer and a 64 bit processor.</p>
				<h3>How to install it</h3>
				<ol>
					<li>Open the file when it has finished downloading.</li>
					<li>Your phone asks whether your browser may install apps. Allow it for this once.</li>
					<li>Tap Install. You can turn the permission off again afterwards.</li>
				</ol>
				<p class="note">Your phone warns about every app that does not come from a store. Only download Windroot from this site or from its itch.io page.</p>
			{:else}<p>The Android version is not ready yet. The <a href="/play">browser version</a> runs on phones today.</p>{/if}
		</div>
	</section>

	<section>
		<div class="device">
			<img class="tablet" src="/art/on-tablet.webp" alt="Windroot on a tablet: Scorchbellow burning in the Emberwood" width="1280" height="720" loading="lazy" />
		</div>
		<div class="text">
			<h2>iPhone and iPad</h2>
			<a class="plank" href="/play">Play in Safari</a>
			<p>There is nothing to download. In Safari, use Share and Add to Home Screen, and the game opens like an app.</p>
		</div>
	</section>
</div>

<style>
	.wrap { max-width: 92rem; margin-inline: auto; padding: clamp(2rem, 5vw, 4rem) var(--edge) 6rem; }
	section { display: grid; gap: 1.8rem; margin-top: clamp(2.5rem, 6vw, 5.5rem); }
	h1 + section { margin-top: clamp(1.8rem, 3vw, 3rem); }
	h2 { font-size: var(--s2); margin-bottom: 0.9rem; }
	h3 { margin: 1.4rem 0 0.5rem; }
	.plank { margin-bottom: 0.9rem; }
	p { max-width: 54ch; }
	ol { margin: 0 0 1em; padding-left: 1.4em; max-width: 54ch; }
	li { margin-bottom: 0.35em; }
	.note { font-size: 1.05rem; opacity: 0.82; }

	.device img { display: block; width: 100%; height: auto; background: #17403c; }
	.phone { border: 10px solid #0a1214; box-shadow: 0 0 0 2px #40605c; border-radius: 26px; }
	.tablet { aspect-ratio: 4 / 3; object-fit: cover; border: clamp(12px, 1.6vw, 20px) solid #0a1214; box-shadow: 0 0 0 2px #40605c; border-radius: 24px; }
	.laptop { padding-inline: 7%; }
	.laptop img { border: clamp(8px, 1vw, 13px) solid #0a1214; border-bottom-width: clamp(12px, 1.6vw, 20px); box-shadow: 0 0 0 2px #40605c; border-radius: 16px 16px 0 0; }
	.base { display: block; position: relative; height: clamp(12px, 1.5vw, 20px); margin-inline: -8.1%; background: linear-gradient(#5b7a75, #36534f 30%, #1d3532); border-radius: 3px 3px 18px 18px; box-shadow: 0 18px 26px -14px #000a; }
	.base::after { content: ''; position: absolute; inset: 0 42% auto; height: 45%; background: #17302d; border-radius: 0 0 8px 8px; }

	@media (max-width: 899px) {
		.device { max-width: 40rem; }
		.tablet { max-width: 30rem; }
	}
	@media (min-width: 900px) {
		section { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(2.5rem, 5vw, 5.5rem); align-items: center; }
		.turned { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); }
		.turned .device { order: 2; }
		.tablet { width: 82% !important; margin-inline: auto; }
	}
</style>
