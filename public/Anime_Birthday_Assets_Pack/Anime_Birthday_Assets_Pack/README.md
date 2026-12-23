# ANIME BIRTHDAY WEBSITE — ASSETS STARTER PACK

This ZIP combines:
1. Original custom decorative assets made for this project (SVG + animated GIF effects).
2. A curated source-link catalog for recognizable anime / cartoon character GIFs.

## Important note about character media
The anime characters and show footage are copyrighted. The pack therefore does **not** re-host or redistribute Tenor/GIPHY character GIFs. Instead, each character folder contains SOURCE_LINKS.txt with pages where you can preview and obtain assets under the platform's current terms. A GIF being viewable on a platform does not automatically grant permission to re-upload it or use it publicly. For a private birthday gift, check the platform's download/share options; for a public website, use assets you have permission to use.

## Included original assets
- 07_Custom_Effects/confetti_overlay.gif — transparent animated confetti
- 07_Custom_Effects/sparkles_overlay.gif — transparent animated sparkles
- 07_Custom_Effects/heart.svg — heart sticker
- 07_Custom_Effects/four_leaf_clover.svg — clover decoration for Black Clover section
- 07_Custom_Effects/magic_star.svg — magical star
- 07_Custom_Effects/speech_bubble.svg — speech bubble
- 10_Website_UI/anime-birthday-animations.css — reusable float, bob, glow, shake, wink animations
- 10_Website_UI/preview.html — tiny preview page

## Folder guide
01 Shinchan | 02 Levi / Attack on Titan | 03 Black Clover | 04 Blue Lock | 05 Bleach | 06 Baymax
07 Custom effects | 08 Backgrounds | 09 Audio | 10 Website UI

The Backgrounds and Audio folders are intentionally empty, ready for your selected wallpaper/music and your personal voice recordings.

## Preview
Open 10_Website_UI/preview.html in a browser. If the GIF/SVG paths do not resolve when opening the file directly, copy the 07_Custom_Effects folder beside the preview folder or use a local web server.

## Integration example
```html
<link rel="stylesheet" href="anime-birthday-animations.css">
<img src="path/to/character.gif" class="float" alt="Character animation">
<img src="path/to/confetti_overlay.gif" class="confetti" alt="">
```

## Accessibility / mobile
Respect `prefers-reduced-motion`; keep character GIFs optimised and avoid stacking many large animations on mobile. Add a sound toggle and do not autoplay audio without a user gesture.

## Licensing for custom motion
The SVG and GIF decorations in this starter pack were created for this project and may be adapted within your birthday website. Character media remains subject to its respective rights holders and platform terms.
