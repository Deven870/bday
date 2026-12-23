import { useState } from 'react'
import { characterAssets, type CharacterAssetId } from '../data/characterAssets'

type CharacterArtworkProps = {
  character: CharacterAssetId
  className?: string
  loading?: 'eager' | 'lazy'
}

export default function CharacterArtwork({ character, className = '', loading = 'eager' }: CharacterArtworkProps) {
  const asset = characterAssets[character]
  const [failedSources, setFailedSources] = useState<string[]>([])
  const sources = [asset.src, asset.fallbackSrc].filter((source): source is string => source !== null)
  const source = sources.find((candidate) => !failedSources.includes(candidate))

  if (!source) {
    return (
      <div className={`art-load-error ${className}`} role="status">
        <span>Unable to load the supplied {asset.name} artwork.</span>
      </div>
    )
  }

  return (
    <img
      className={`character-art ${className}`}
      src={source}
      alt={source === asset.fallbackSrc ? asset.fallbackAlt : asset.alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSources((failed) => [...failed, source])}
    />
  )
}
