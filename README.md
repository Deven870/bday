# AnimeVerse

AnimeVerse is a sequential, single-screen birthday story built on Vite, React, and TypeScript. It reuses the site's purple/pink identity, personal photos, audio, effects, and supplied character art; it does not display a dashboard or a grid of birthday sections.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm 10+.

From Windows CMD:

```cmd
cd /d C:\Users\DEVENDER\OneDrive\Desktop\bday\bday
npm ci
npm run dev
```

If Node is managed by `fnm`, activate it in CMD before running these commands:

```cmd
for /f "tokens=*" %i in ('fnm env --shell cmd') do @call %i
fnm use lts-latest
```

Open the localhost URL printed by Vite. Validate the project with:

```cmd
npm run check:assets
npm run build
npm run lint
```

`npm run start` serves the production build on `PORT` when set, or port 4173 otherwise. Run `npm run build` first.

## Render deployment

`vite.config.ts` allows `bday-10ky.onrender.com` for both the development server and Vite Preview, while preserving the previous preview hostnames. For a Render web service using this repository, use `npm run build` as the build command and `npm run start` as the start command. Render redeploys after the change is pushed to the connected repository branch.

## Story flow

The app renders one active experience at a time:

1. Entrance
2. Birthday date PIN
3. Gojo birthday reveal
4. YES/NO game
5. Anime character selector
6. Birthday celebration
7. Personal photo gallery
8. Personal letter
9. Final surprise

Continue/Back controls and a Home/reset button navigate without reloading. The PIN screen cannot be skipped through the normal controls. Refreshing restarts at the entrance and requires the PIN again.

## Personal content and available media

- All 32 personal JPEGs in `public/gallery/` remain mapped by `src/data/gallery.ts`. Captions stay editable placeholders because the supplied filenames do not describe the memories. Photos use `object-fit: contain`; the viewer supports previous/next, keyboard, and touch navigation.
- Both MP3 tracks remain in `public/`. Anjaana Anjaani Ki Kahani is the only track exposed in the player and attempts to autoplay from the beginning; use the header sound button if the browser blocks autoplay. Tumse Hi Tumse remains in the audio configuration but is not exposed in the player.
- The personal voice recording in `public/WhatsApp Audio 2026-12-23 at 23.01.16.mp3` (converted from the supplied MP4 for browser compatibility) appears below the opened letter. Playing it pauses the birthday music, which resumes when the recording ends if it was playing beforehand.
- The supplied confetti GIF and star/clover/heart effects are reused.
- Anime Universe now has four duo cards, each with two supplied GIFs: Shinchan/Baymax, Asta/Gojo-Geto, Nezuko/Zenitsu, and Denki Kaminari/Taro Sakamoto. Selecting a character in a card shows their birthday message. Yuno, Noelle, Levi, Isagi, Bachira, Nagi, and Ichigo remain available as message-only choices because matching animated art was not supplied.
- The Final Surprise shows the supplied Baymax GIF and the added `rihitk.gif` silhouette alongside the existing birthday message and controls.
- The Gojo GIF contains both Gojo Satoru and Suguru Geto; its alt text describes both. The Levi GIF is a single frame, so Levi is not presented as an animated GIF. `friends.gif` is retained but not displayed because it shows live-action people rather than anime characters.
- All 14 files in `src/data/anime/` are retained. The character artwork and card mappings use supplied local files only; no external character art is fetched at runtime.
- The asset pack's source links are discovery links and do not establish redistribution permission. The pack README and each platform's current terms apply.

## Birthday-specific configuration

`src/data/birthdayConfig.ts` contains the greetings, game messages, letter copy/signature, celebration/final text, blank recipient/date fields, PIN, and audio labels/paths. `src/data/pinValidation.ts` validates the four-digit PIN separately from the UI. `src/data/gallery.ts` contains the editable captions; `src/data/characterAssets.ts` maps available character media and explicitly leaves missing art unconfigured.

The PIN is `2412`, as requested, but it is bundled into client-side JavaScript. This is only a friendly interaction gate—not authentication or access control. Do not rely on it to protect the personal photos or audio; those files are publicly requestable if the site is deployed publicly.

## Project map

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for the code and asset layout and [CLEANUP_REPORT.md](./CLEANUP_REPORT.md) for the audit, sequential-flow implementation, and validation status.
