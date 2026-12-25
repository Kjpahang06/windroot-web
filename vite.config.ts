import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Every page is made ahead of time, so there is no server code to attack. The policy below lets the pages run only
// their own files and show only the playable build of the game.
const PLAY = 'https://windroot-play.vercel.app';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
			},
			adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html', strict: true }),
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['none'],
					'script-src': ['self'],
					'style-src': ['self', 'unsafe-inline'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'media-src': ['self'],
					'connect-src': ['self'],
					'frame-src': [PLAY],
					'manifest-src': ['self'],
					'base-uri': ['self'],
					'form-action': ['none'],
					'object-src': ['none'],
					'upgrade-insecure-requests': true
				}
			}
		})
	]
});
