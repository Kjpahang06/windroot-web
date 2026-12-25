// The addresses of the game. A download that is null is shown as "not ready yet".
export const site = {
	name: 'Windroot',
	url: 'https://windroot-web.vercel.app',
	play: 'https://windroot-play.vercel.app',
	apk: { href: '/get/Windroot.apk', size: '92 MB' } as null | { href: string; size: string },
	windows: null as null | { href: string; size: string },
	trailer: null as null | { src: string; poster: string },
	gameplay: null as null | { src: string; poster: string },
	// Screenshots for the home page, 1920 x 1080; 5, 9 or 13 of them fill the rows. The section hides itself while this is empty.
	shots: [] as { src: string; alt: string }[],
	version: '0.10.0'
};
