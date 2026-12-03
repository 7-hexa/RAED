# RAED / RS — Streamer Links Website

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Live site
[https://7-hexa.github.io/RAED/](https://7-hexa.github.io/RAED/)

GitHub Pages serves the built files from the `gh-pages` branch. Rebuild and publish that branch after changing the site.

## Run (VS Code terminal)
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
```

## Background video
1. Copy your video to `public/videos/background.mp4` (optional `background.webm` too).
2. Tweak or disable in `src/config/site.ts` (`background.enabled`).
   The page stays black while the video loads; the built-in scene appears only if video playback is disabled or fails.
If no video is found, the built-in Los Santos vector scene is shown instead.
A small pause button appears bottom-right when the video is playing. Video playback is deferred until ENTER, and the Kick player loads when scrolled into view to keep startup quick.
For clearer playback without the original video's 60 fps load, the background uses H.264 at 1080p/30 fps with AAC audio. Use 720p/30 fps instead on slower devices.

## Font
The page uses Pricedown with Teko as a fallback.

## Social links
Edit `src/config/socials.ts` — the only place URLs live. Exactly 6 cards.
