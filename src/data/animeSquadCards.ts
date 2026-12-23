import type { CharacterAssetId } from './characterAssets'

type AnimeSquadCard = {
  id: string
  title: string
  characters: [CharacterAssetId, CharacterAssetId]
}

export const animeSquadCards: AnimeSquadCard[] = [
  { id: 'laughs-and-hugs', title: 'LAUGHS & HUGS', characters: ['shinchan', 'baymax'] },
  { id: 'magic-and-infinity', title: 'MAGIC & INFINITY', characters: ['asta', 'gojo'] },
  { id: 'demon-slayer-duo', title: 'DEMON SLAYER DUO', characters: ['nezuko', 'zenitsu'] },
  { id: 'anime-action', title: 'ANIME ACTION', characters: ['denki', 'sakamoto'] },
]
