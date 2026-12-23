# AnimeVerse birthday surprise

A responsive birthday scrapbook inspired by the supplied AnimeVerse reference. The existing project remains a Vite + React + TypeScript app; the experience is presented as linked cards with the established purple/pink birthday atmosphere.

## Run locally (Windows)

```powershell
Set-Location 'C:\Users\DEVENDER\OneDrive\Desktop\bday\bday'
npm install
npm run dev
```

Open the localhost URL printed by Vite. Verify production output with:

```powershell
npm run build
npm run lint
```

Requires Node.js 20.19+ or 22.12+ and npm 10+.

## Personal photos

The 32 supplied JPEGs in `public/gallery/` are included in `src/data/gallery.ts`. The gallery shows three at a time; the gallery arrows cycle through every image. Selecting a photo opens the full-size image without cropping, with previous/next buttons, keyboard arrows, Escape-to-close, and touch swipes.

Photo captions are intentionally editable placeholders because the supplied filenames do not describe the memories. Edit the `caption` property generated in `src/data/gallery.ts` when you are ready to add your own wording.

## Supplied anime asset pack

Original effects are loaded from `public/Anime_Birthday_Assets_Pack/Anime_Birthday_Assets_Pack/`:

- `07_Custom_Effects/confetti_overlay.gif`
- `07_Custom_Effects/sparkles_overlay.gif`
- `07_Custom_Effects/four_leaf_clover.svg`
- `07_Custom_Effects/heart.svg`
- `07_Custom_Effects/magic_star.svg`
- `07_Custom_Effects/speech_bubble.svg`

The motion classes in `src/App.css` reuse the supplied website animation patterns (float, bob, glow, shake, and wink), with reduced-motion support.

The character folders contain `SOURCE_LINKS.txt`, not character images or GIFs. There are currently no character artwork files in the project. The site keeps the existing placeholders and uses a manifest-backed media component so approved artwork can replace them without changing the card layout.

### Character media slots

Place authorized media in `public/assets/characters/animations/` or `public/assets/characters/illustrations/`, then set that character's `src` in `src/data/characterAssets.ts` to the matching public URL. For example, the recommended animated Asta path is `/assets/characters/animations/asta-sword.webp`. Set `motion` to `css-idle` only for a still illustration; GIF/animated WebP files use their own native frames.

Recommended asset specification for each individual character:

- Transparent animated WebP (preferred) or GIF; use a transparent PNG for still art.
- 640 × 800 pixels (portrait 4:5), with the full character inside the canvas and no baked-in background.
- Keep each animated file at or below 2 MB for mobile loading; use a short seamless loop without audio.
- The site uses `object-fit: contain`, lazy loading, and a visible error message if a configured file is missing.

| Character | Recommended animated filename |
| --- | --- |
| Shinchan | `shinchan-dance.webp` |
| Asta | `asta-sword.webp` |
| Yuno | `yuno-wind.webp` |
| Noelle | `noelle-water.webp` |
| Captain Levi | `levi-cleaning.webp` |
| Isagi | `isagi-celebration.webp` |
| Bachira | `bachira-bounce.webp` |
| Nagi | `nagi-idle.webp` |
| Ichigo | `ichigo-entrance.webp` |
| Baymax | `baymax-hug.webp` |

These are recommended delivery dimensions, not properties of the absent source files. A licensed still can instead be placed in `illustrations/` as a transparent PNG and its `src` configured in the manifest.

### Character source and reuse notes

The supplied source-link catalog points to a GIPHY Shinchan collection and Tenor pages for Asta, Levi, Blue Lock, Ichigo, and Baymax. These are discovery/share pages, not proof that the underlying character art may be downloaded, re-hosted, or redistributed. The pack itself warns that a GIF being viewable does not grant those rights. The GIPHY [User Terms](https://support.giphy.com/hc/en-us/articles/360020027752-GIPHY-User-Terms-of-Service) and [Tenor Terms](https://tenor.com/legal-terms) govern use of their services; obtain rights-holder permission for files hosted with this site, or use an official embed/API only if its current terms authorize your intended use. No permitted direct downloads were confirmed for the supplied character links.

The pack has no Yuno or Noelle source link. Obtain their artwork from a rights-holder-approved source or provide licensed files; do not substitute unrelated characters.

## Personal media still to provide

- Voice-note recordings: `public/assets/audio/voice-notes/`
- Personal birthday-letter wording and signature: in `src/App.tsx`, `initialLetter`
- Birthday date: shown as pending in the Date Pin card
- Character artwork/animations: `public/assets/characters/`

The Music card plays the two MP3s already in `public/`. Audio does not autoplay; the top sound controls and the player require visitor interaction.

## Project files

- `src/App.tsx`: page cards, navigation, photo lightbox, Yes/No, Black Clover interaction, and audio.
- `src/App.css`: responsive layout and the reference-matched visual styling.
- `src/data/gallery.ts`: all personal photo paths and editable placeholder captions.
- `src/data/characterAssets.ts`: character asset paths, accessibility text, and motion settings.
- `public/Anime_Birthday_Assets_Pack/`: supplied original effects and character source-link catalog.
- `public/gallery/`: supplied personal photographs.
