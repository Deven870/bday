# AnimeVerse V2 project structure

```text
AnimeVerse-V2/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── .oxlintrc.json
├── README.md
├── PROJECT_STRUCTURE.md
├── CLEANUP_REPORT.md
├── scripts/
│   ├── start-preview.mjs
│   └── validate-assets.mjs
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── components/
│   │   └── CharacterArtwork.tsx
│   ├── data/
│   │   ├── animeSquadCards.ts
│   │   ├── birthdayConfig.ts
│   │   ├── characterAssets.ts
│   │   ├── gallery.ts
│   │   ├── pinValidation.ts
│   │   └── anime/
│   │       ├── friends.gif               # retained, not used (live-action)
│   │       ├── gun-demon-slayer.gif       # Nezuko GIF
│   │       ├── my-hero-academia-boku-no-hero-academia.gif # Denki Kaminari
│   │       ├── rihitk.gif                 # Final Surprise silhouette
│   │       ├── sakamoto-sakamoto-days.gif # Sakamoto Days GIF
│   │       ├── blackclover/     # Asta GIF + JPEG
│   │       ├── GOJO/            # Gojo/Geto, Baymax, and Zenitsu GIFs
│   │       ├── levi/            # Levi JPEG + one-frame GIF
│   │       └── shinchan/        # Shinchan GIF + transparent PNG
│   └── styles/
│       └── design-tokens.css
└── public/
    ├── gallery/                 # 32 original personal JPEGs
    ├── assets/
    │   ├── animeverse.svg
    │   ├── audio/               # empty voice-note/music/effect slots
    │   ├── characters/          # empty animation/illustration slots
    │   ├── fonts/
    │   └── photos/
    ├── Anime_Birthday_Assets_Pack/
    │   └── Anime_Birthday_Assets_Pack/
    │       ├── 01_Shinchan/     # source link only
    │       ├── 02_Levi_AOT/     # source link only
    │       ├── 03_Black_Clover/ # source link only
    │       ├── 04_Blue_Lock/    # source link only
    │       ├── 05_Bleach/       # source link only
    │       ├── 06_Baymax/       # source link only
    │       ├── 07_Custom_Effects/
    │       ├── 10_Website_UI/
    │       ├── asset_manifest.json
    │       └── README.md
    ├── Jaane Kyun Dostana Original Motion Picturetrack 320 Kbps.mp3
    ├── Bruno_Mar_-_Count_On_Me_(mp3.pm).mp3
    ├── favicon.svg              # retained legacy asset
    ├── icons.svg                # retained, currently unreferenced sprite
    └── Untitled-1.txt           # retained legacy text containing an absent audio path
```

## Source responsibilities

- `src/main.tsx`: React entry point and global stylesheet import.
- `src/App.tsx`: active screen state, ordered story navigation, PIN flow, interactions, gallery lightbox, and persistent audio player.
- `src/App.css`: single-screen layouts, theme, responsive breakpoints, and motion.
- `src/index.css` and `src/styles/design-tokens.css`: browser baseline and shared CSS tokens.
- `src/components/CharacterArtwork.tsx`: accessible display/fallback handling for imported local character assets.
- `src/data/birthdayConfig.ts`: birthday messages, letter content, PIN value, and audio sources.
- `src/data/pinValidation.ts`: four-digit PIN validation, separated from screen presentation.
- `src/data/gallery.ts`: gallery image list, alt text, and editable captions.
- `src/data/characterAssets.ts`: local character media imports and accessibility metadata.
- `src/data/anime/`: original supplied character media. Used files are imported by Vite; unrelated supplied files are retained but not displayed.
- `scripts/validate-assets.mjs`: checks gallery, decorative, configured character, audio, and favicon paths.
- `scripts/start-preview.mjs`: cross-platform production-preview startup using `PORT` or 4173.

`public/` files are served at the site root and are not imported through the TypeScript module graph. Character images in `src/data/anime/` are bundled by Vite from their TypeScript imports. Asset moves require updating those imports and the asset checker. The app always starts at Entrance; only the active story screen is rendered. The PIN is a client-side navigation gate, not security.
