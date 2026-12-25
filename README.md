# windroot-web

The website of **Windroot**, a pixel art action roguelite by Klynt James at Pzytrix Studio: the story, a wiki, the trailers, the downloads and the way into the [playable build](https://github.com/Kjpahang06/windroot-play).

Made with SvelteKit. Every page is built ahead of time, so there is no server code, no database, no cookie and no key in here.

```sh
npm ci
npm run dev      # work on it
npm run check    # types and accessibility
npm run build    # the finished site, in build/
npm run preview  # look at the finished site
```

## Where things are

| Change | Where |
| --- | --- |
| Addresses, downloads, trailers, screenshots | `src/lib/site.ts` (what is `null` or empty hides itself) |
| Heroes, lands, elders, relics, blessings, traits | `src/lib/data/*.json`, taken from the game |
| Pictures | `static/art`, cut from the game |
| Android app | `static/get/Windroot.apk` |
| What a page may load | `csp` in `vite.config.ts` |
| Headers and caching | `vercel.json` |

If the playable build moves, change its address in `src/lib/site.ts` and in `vite.config.ts`, and let the new site frame it in the `vercel.json` of windroot-play.

Vercel builds and publishes every push to `main`.

## Rights

The game, its name, logo, art and writing belong to Klynt James, Pzytrix Studio. All rights reserved. The fonts are Alegreya and Alegreya SC by Juan Pablo del Peral (SIL Open Font License).
