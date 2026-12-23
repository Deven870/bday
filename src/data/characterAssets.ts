import astaStill from './anime/blackclover/blackclover.jpeg'
import astaAnimation from './anime/blackclover/iihOMRTRKlm.gif'
import baymaxHug from './anime/GOJO/big-hero-six-hug.gif'
import denkiAnimation from './anime/my-hero-academia-boku-no-hero-academia.gif'
import gojoAnimation from './anime/GOJO/gojo-e-geto-geto.gif'
import nezukoAnimation from './anime/gun-demon-slayer.gif'
import leviPortrait from './anime/levi/images.jpeg'
import rihitkAnimation from './anime/rihitk.gif'
import sakamotoAnimation from './anime/sakamoto-sakamoto-days.gif'
import shinchanAnimation from './anime/shinchan/ketawa-love.gif'
import shinchanPortrait from './anime/shinchan/img_character01.png'
import zenitsuAnimation from './anime/GOJO/zenitsu-agatsuma-zenitsu.gif'

export type CharacterAssetId =
  | 'shinchan'
  | 'asta'
  | 'yuno'
  | 'noelle'
  | 'gojo'
  | 'levi'
  | 'isagi'
  | 'bachira'
  | 'nagi'
  | 'ichigo'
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
  src: string | null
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
  yuno: {
    name: 'Yuno',
    alt: 'Yuno surrounded by wind magic',
    fallbackAlt: 'Yuno surrounded by wind magic',
    src: null,
    fallbackSrc: null,
  },
  noelle: {
    name: 'Noelle',
    alt: 'Noelle using water magic',
    fallbackAlt: 'Noelle using water magic',
    src: null,
    fallbackSrc: null,
  },
  gojo: {
    name: 'Gojo Satoru',
    alt: 'Animated scene featuring Gojo Satoru and Suguru Geto',
    fallbackAlt: 'Animated scene featuring Gojo Satoru and Suguru Geto',
    src: gojoAnimation,
    fallbackSrc: null,
  },
  levi: {
    name: 'Captain Levi',
    alt: 'Captain Levi portrait',
    fallbackAlt: 'Captain Levi portrait',
    src: leviPortrait,
    fallbackSrc: null,
  },
  isagi: {
    name: 'Isagi',
    alt: 'Isagi celebrating a goal',
    fallbackAlt: 'Isagi celebrating a goal',
    src: null,
    fallbackSrc: null,
  },
  bachira: {
    name: 'Bachira',
    alt: 'Bachira bouncing playfully',
    fallbackAlt: 'Bachira bouncing playfully',
    src: null,
    fallbackSrc: null,
  },
  nagi: {
    name: 'Nagi',
    alt: 'Nagi relaxing sleepily',
    fallbackAlt: 'Nagi relaxing sleepily',
    src: null,
    fallbackSrc: null,
  },
  ichigo: {
    name: 'Ichigo',
    alt: 'Ichigo making a dramatic entrance',
    fallbackAlt: 'Ichigo making a dramatic entrance',
    src: null,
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
