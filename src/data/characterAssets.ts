export type CharacterAssetId =
  | 'shinchan'
  | 'asta'
  | 'yuno'
  | 'noelle'
  | 'levi'
  | 'isagi'
  | 'bachira'
  | 'nagi'
  | 'ichigo'
  | 'baymax'

type CharacterAsset = {
  name: string
  alt: string
  src: string | null
  motion: 'native' | 'css-idle'
  animatedPath: string
  illustrationPath: string
}

export const characterAssets: Record<CharacterAssetId, CharacterAsset> = {
  shinchan: {
    name: 'Shinchan',
    alt: 'Shinchan dancing',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/shinchan-dance.webp',
    illustrationPath: '/assets/characters/illustrations/shinchan.png',
  },
  asta: {
    name: 'Asta',
    alt: 'Asta raising his Demon-Slayer Sword',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/asta-sword.webp',
    illustrationPath: '/assets/characters/illustrations/asta.png',
  },
  yuno: {
    name: 'Yuno',
    alt: 'Yuno surrounded by wind magic',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/yuno-wind.webp',
    illustrationPath: '/assets/characters/illustrations/yuno.png',
  },
  noelle: {
    name: 'Noelle',
    alt: 'Noelle using water magic',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/noelle-water.webp',
    illustrationPath: '/assets/characters/illustrations/noelle.png',
  },
  levi: {
    name: 'Captain Levi',
    alt: 'Captain Levi cleaning',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/levi-cleaning.webp',
    illustrationPath: '/assets/characters/illustrations/levi.png',
  },
  isagi: {
    name: 'Isagi',
    alt: 'Isagi celebrating a goal',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/isagi-celebration.webp',
    illustrationPath: '/assets/characters/illustrations/isagi.png',
  },
  bachira: {
    name: 'Bachira',
    alt: 'Bachira bouncing playfully',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/bachira-bounce.webp',
    illustrationPath: '/assets/characters/illustrations/bachira.png',
  },
  nagi: {
    name: 'Nagi',
    alt: 'Nagi relaxing sleepily',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/nagi-idle.webp',
    illustrationPath: '/assets/characters/illustrations/nagi.png',
  },
  ichigo: {
    name: 'Ichigo',
    alt: 'Ichigo making a dramatic entrance',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/ichigo-entrance.webp',
    illustrationPath: '/assets/characters/illustrations/ichigo.png',
  },
  baymax: {
    name: 'Baymax',
    alt: 'Baymax offering a gentle hug',
    src: null,
    motion: 'native',
    animatedPath: '/assets/characters/animations/baymax-hug.webp',
    illustrationPath: '/assets/characters/illustrations/baymax.png',
  },
}
