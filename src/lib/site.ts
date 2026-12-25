// The addresses of the game. A download that is null is shown as "not ready yet".
export const site = {
	name: 'Windroot',
	url: 'https://windroot-web.vercel.app',
	play: 'https://windroot-play.vercel.app',
	apk: { href: '/get/Windroot.apk', size: '92 MB' } as null | { href: string; size: string },
	windows: { href: '/get/Windroot-Windows.zip', size: '92 MB' } as null | { href: string; size: string },
	trailer: { src: '/video/windroot-trailer.mp4?v=2', poster: '/video/trailer.webp' } as null | { src: string; poster: string },
	gameplay: { src: '/video/windroot-gameplay.mp4?v=2', poster: '/video/gameplay.webp' } as null | { src: string; poster: string },
	// Screenshots for the home page, 1920 x 1080; 5, 9 or 13 of them fill the rows. The section hides itself while this is empty.
	shots: [
		{ src: '/art/shots/windwright.webp', alt: 'Windwright raises the Great Mill over the Whispering Canopy' },
		{ src: '/art/shots/old-bellows.webp', alt: 'Old Bellows asks you to put the seed down' },
		{ src: '/art/shots/tidemother.webp', alt: 'Skyshot against Maelis, the Tidemother, with the tide in' },
		{ src: '/art/shots/big-trick.webp', alt: 'Foxglove calls the Big Trick' },
		{ src: '/art/shots/scorchbellow.webp', alt: 'Cinder Witch and Scorchbellow in the Emberwood' },
		{ src: '/art/shots/nightthorn.webp', alt: 'Nightthorn marks a whole wave in the Petalfall Gardens' },
		{ src: '/art/shots/miller-king.webp', alt: 'The Miller King fights among the old mills' },
		{ src: '/art/shots/blessings.webp', alt: 'Three blessings, and you may keep one' },
		{ src: '/art/shots/caverns.webp', alt: 'The Gloamcap Caverns from above' }
	] as { src: string; alt: string }[],
	version: '0.10.0'
};
