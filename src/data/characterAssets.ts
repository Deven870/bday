import astaStill from './anime/blackclover/blackclover.jpeg'
import astaAnimation from './anime/blackclover/iihOMRTRKlm.gif'
import baymaxHug from './anime/GOJO/big-hero-six-hug.gif'
import denkiAnimation from './anime/my-hero-academia-boku-no-hero-academia.gif'
import gojoAnimation from './anime/GOJO/gojo-e-geto-geto.gif'
import nezukoAnimation from './anime/gun-demon-slayer.gif'
import rihitkAnimation from './anime/rihitk.gif'
import sakamotoAnimation from './anime/sakamoto-sakamoto-days.gif'
import shinchanAnimation from './anime/shinchan/ketawa-love.gif'
import shinchanPortrait from './anime/shinchan/img_character01.png'
import zenitsuAnimation from './anime/GOJO/zenitsu-agatsuma-zenitsu.gif'

export type CharacterAssetId =
  | 'shinchan'
  | 'asta'
  | 'gojo'
  | 'baymax'
  | 'nezuko'
  | 'zenitsu'
  | 'denki'
  | 'sakamoto'
  | 'rihitk'

type CharacterAsset = {
  name: string
  alt: string
  fallbackAlt: string
  src: string
  fallbackSrc: string | null
}

export const characterAssets: Record<CharacterAssetId, CharacterAsset> = {
  shinchan: {
    name: 'Shinchan',
    alt: 'Animated Shinchan laughing',
    fallbackAlt: 'Transparent Shinchan character artwork',
    src: shinchanAnimation,
    fallbackSrc: shinchanPortrait,
  },
  asta: {
    name: 'Asta',
    alt: 'Animated close-up of Asta',
    fallbackAlt: 'Full-body Asta artwork',
    src: astaAnimation,
    fallbackSrc: astaStill,
  },
  gojo: {
    name: 'Gojo Satoru',
    alt: 'Animated scene featuring Gojo Satoru and Suguru Geto',
    fallbackAlt: 'Animated scene featuring Gojo Satoru and Suguru Geto',
    src: gojoAnimation,
    fallbackSrc: null,
  },
  baymax: {
    name: 'Baymax',
    alt: 'Animated Baymax hug',
    fallbackAlt: 'Baymax offering a gentle hug',
    src: baymaxHug,
    fallbackSrc: null,
  },
  nezuko: {
    name: 'Nezuko',
    alt: 'Animated Nezuko scene from Demon Slayer',
    fallbackAlt: 'Animated Nezuko scene from Demon Slayer',
    src: nezukoAnimation,
    fallbackSrc: null,
  },
  zenitsu: {
    name: 'Zenitsu',
    alt: 'Animated Zenitsu playing a traditional instrument',
    fallbackAlt: 'Animated Zenitsu playing a traditional instrument',
    src: zenitsuAnimation,
    fallbackSrc: null,
  },
  denki: {
    name: 'Denki Kaminari',
    alt: 'Animated Denki Kaminari scene from My Hero Academia',
    fallbackAlt: 'Animated Denki Kaminari scene from My Hero Academia',
    src: denkiAnimation,
    fallbackSrc: null,
  },
  sakamoto: {
    name: 'Taro Sakamoto',
    alt: 'Animated Taro Sakamoto scene from Sakamoto Days',
    fallbackAlt: 'Animated Taro Sakamoto scene from Sakamoto Days',
    src: sakamotoAnimation,
    fallbackSrc: null,
  },
  rihitk: {
    name: 'Rihitk',
    alt: 'Animated Rihitk silhouette',
    fallbackAlt: 'Animated Rihitk silhouette',
    src: rihitkAnimation,
    fallbackSrc: null,
  },
}
