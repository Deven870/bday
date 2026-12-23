import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Mail,
  Music2,
  Play,
  Sparkles,
  Sword,
  Volume2,
  VolumeX,
  Wind,
  Droplets,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { characterAssets, type CharacterAssetId } from './data/characterAssets'
import { galleryPhotos } from './data/gallery'
import './App.css'

const effects = '/Anime_Birthday_Assets_Pack/Anime_Birthday_Assets_Pack/07_Custom_Effects'
const birthdayTrack = encodeURI('/Jaane Kyun Dostana Original Motion Picturetrack 320 Kbps.mp3')
const ambientTrack = encodeURI('/Bruno_Mar_-_Count_On_Me_(mp3.pm).mp3')

const navigation = [
  { label: 'Home', id: 'home', icon: Heart },
  { label: 'Memories', id: 'memories', icon: Sparkles },
  { label: 'Surprise', id: 'surprise', icon: Gift },
  { label: 'Letter', id: 'letter', icon: Mail },
  { label: 'Music', id: 'music', icon: Music2 },
]

const noMessages = [
  'Wait, you have to see this one! 😤',
  'The squad has already prepared the surprise...',
  'Okay, last chance to say YES? 🥺',
]

const squadGreetings = {
  asta: { name: 'Asta', line: 'No giving up! This birthday is going to be legendary!', icon: Sword },
  yuno: { name: 'Yuno', line: 'May your next year soar higher than the wind.', icon: Wind },
  noelle: { name: 'Noelle', line: 'A tidal wave of birthday wishes, coming right up.', icon: Droplets },
}

const guestCharacters = [
  'Shinchan',
  'Captain Levi',
  'Isagi',
  'Bachira',
  'Nagi',
  'Ichigo',
  'Baymax',
]

const celebrationCharacters: CharacterAssetId[] = ['asta', 'shinchan', 'baymax']
const finalCharacters: CharacterAssetId[] = [
  'shinchan',
  'asta',
  'yuno',
  'noelle',
  'levi',
  'isagi',
  'bachira',
  'nagi',
  'ichigo',
  'baymax',
]

const initialLetter =
  'Your personal birthday letter will appear here when you share the wording. Nothing has been invented for this note.'

function CardLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="card-label">
      <span>{number}</span>
      {children}
    </p>
  )
}

function AssetPending({ children }: { children: ReactNode }) {
  return (
    <span className="asset-pending">
      <span className="pending-light" />
      {children} ART NOT INCLUDED
    </span>
  )
}

function CharacterArtwork({
  character,
  className,
  fallback,
}: {
  character: CharacterAssetId
  className: string
  fallback: ReactNode
}) {
  const asset = characterAssets[character]
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const src = asset.src

  if (!src) return fallback
  if (failedSrc === src) {
    return (
      <span className="character-art-error" role="status">
        {asset.name} image failed to load; check the configured file path.
      </span>
    )
  }

  return (
    <img
      className={`character-art ${className}${asset.motion === 'css-idle' ? ' character-art--css-idle' : ''}`}
      src={src}
      alt={asset.alt}
      width="320"
      height="400"
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  )
}

function CharacterArtStrip({
  characters,
  className,
  fallback,
}: {
  characters: CharacterAssetId[]
  className: string
  fallback: ReactNode
}) {
  const availableCharacters = characters.filter((character) => characterAssets[character].src)
  if (availableCharacters.length === 0) return fallback

  return (
    <div className={className} role="group" aria-label="Birthday character artwork">
      {availableCharacters.map((character) => (
        <CharacterArtwork
          key={character}
          character={character}
          className="character-art-strip-item"
          fallback={null}
        />
      ))}
    </div>
  )
}

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)
  const [activeNav, setActiveNav] = useState('home')
  const [galleryStart, setGalleryStart] = useState(0)
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [letterOpened, setLetterOpened] = useState(false)
  const [candlesLit, setCandlesLit] = useState(true)
  const [confettiVisible, setConfettiVisible] = useState(false)
  const [secretRevealed, setSecretRevealed] = useState(false)
  const [spellActive, setSpellActive] = useState(false)
  const [selectedGreeting, setSelectedGreeting] = useState<keyof typeof squadGreetings>('asta')
  const [backgroundPlaying, setBackgroundPlaying] = useState(false)
  const [audioMessage, setAudioMessage] = useState('')

  const backgroundAudioRef = useRef<HTMLAudioElement | null>(null)
  const closePhotoButtonRef = useRef<HTMLButtonElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  const displayedPhotos = Array.from({ length: 3 }, (_, index) =>
    (galleryStart + index) % galleryPhotos.length,
  )
  const greeting = squadGreetings[selectedGreeting]
  const GreetingIcon = greeting.icon

  useEffect(() => {
    document.title = 'AnimeVerse — Your Birthday Surprise'
  }, [])

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter(Boolean)
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
        if (visibleEntry) setActiveNav(visibleEntry.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((section) => {
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!confettiVisible) return
    const timeout = window.setTimeout(() => setConfettiVisible(false), 1900)
    return () => window.clearTimeout(timeout)
  }, [confettiVisible])

  useEffect(() => {
    if (!spellActive) return
    const timeout = window.setTimeout(() => setSpellActive(false), 850)
    return () => window.clearTimeout(timeout)
  }, [spellActive])

  useEffect(() => {
    if (selectedPhoto === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closePhotoButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
      if (event.key === 'ArrowLeft') {
        setSelectedPhoto((current) => current === null ? null : (current - 1 + galleryPhotos.length) % galleryPhotos.length)
      }
      if (event.key === 'ArrowRight') {
        setSelectedPhoto((current) => current === null ? null : (current + 1) % galleryPhotos.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPhoto])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const revealConfetti = () => setConfettiVisible(true)

  const toggleBackgroundMusic = async () => {
    const audio = backgroundAudioRef.current
    if (!audio) return

    if (backgroundPlaying) {
      audio.pause()
      setBackgroundPlaying(false)
      return
    }

    try {
      await audio.play()
      setBackgroundPlaying(true)
      setAudioMessage('')
    } catch {
      setBackgroundPlaying(false)
      setAudioMessage('Music could not start. Use the player in the Music card instead.')
    }
  }

  const changePhoto = (direction: -1 | 1) => {
    setSelectedPhoto((current) => {
      if (current === null) return null
      return (current + direction + galleryPhotos.length) % galleryPhotos.length
    })
  }

  const handlePhotoTouchStart = (event: TouchEvent<HTMLImageElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handlePhotoTouchEnd = (event: TouchEvent<HTMLImageElement>) => {
    if (touchStartX.current === null) return
    const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (Math.abs(distance) > 45) changePhoto(distance > 0 ? -1 : 1)
    touchStartX.current = null
  }

  return (
    <main className="birthday-site">
      <div className="cosmic-backdrop" aria-hidden="true">
        <span className="cosmic-star star-a">✦</span>
        <span className="cosmic-star star-b">✧</span>
        <span className="cosmic-star star-c">✦</span>
        <span className="cosmic-star star-d">✧</span>
      </div>

      <header className="topbar">
        <a className="brand" href="#home" aria-label="AnimeVerse home">
          <span className="brand-crown">♕</span>
          <span><i>Anime</i>Verse</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ label, id, icon: Icon }) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? 'active' : ''}>
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="topbar-actions">
          <button
            type="button"
            className={`sound-switch${backgroundPlaying ? ' on' : ''}`}
            onClick={() => void toggleBackgroundMusic()}
            aria-label={backgroundPlaying ? 'Pause background music' : 'Play background music'}
            aria-pressed={backgroundPlaying}
          >
            <span />
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => void toggleBackgroundMusic()}
            aria-label={backgroundPlaying ? 'Mute background music' : 'Unmute background music'}
          >
            {backgroundPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <span className="top-greeting">Happy Birthday! <Heart size={13} /></span>
        </div>
      </header>
      {audioMessage && <p className="audio-notice" role="status">{audioMessage}</p>}

      {confettiVisible && (
        <img
          className="confetti-burst"
          src={`${effects}/confetti_overlay.gif`}
          alt=""
          aria-hidden="true"
        />
      )}

      <div className="story-grid">
        <section className="story-card entrance-card" id="home" aria-labelledby="entrance-title">
          <CardLabel number="1.">Entrance Screen</CardLabel>
          <div className="entrance-content">
            <div className="entrance-copy">
              <p className="handwritten greeting-line">HEY <em>YOU!!</em></p>
              <h1 id="entrance-title" className="handwritten">Stop right there...</h1>
              <button type="button" className="pink-button" onClick={() => scrollTo('surprise')}>
                OPEN YOUR BIRTHDAY SURPRISE <Heart size={17} fill="currentColor" />
              </button>
              <span className="asset-note"><AssetPending>Shinchan dancing animation</AssetPending></span>
            </div>
            <div className="entrance-character">
              <div className="entrance-character-art-wrap">
                <CharacterArtwork
                  character="shinchan"
                  className="entrance-character-art"
                  fallback={(
                    <div className="character-placeholder" role="img" aria-label="Shinchan artwork is not included">
                      <Sparkles size={28} />
                      <strong>Shinchan</strong>
                      <small>Animation asset pending</small>
                    </div>
                  )}
                />
              </div>
              <img className="float" src={`${effects}/magic_star.svg`} alt="" aria-hidden="true" />
            </div>
          </div>
          <span className="card-doodle doodle-crown" aria-hidden="true">♕</span>
        </section>

        <section className="story-card yes-no-card" id="surprise" aria-labelledby="question-title">
          <CardLabel number="2.">YES/NO Game</CardLabel>
          <div className="question-paper">
            <p className="handwritten">I have made something<br />for you...</p>
            <h2 id="question-title" className="handwritten">Do you wanna see it?</h2>
            <div className="answer-actions">
              <button
                type="button"
                className="pink-button yes-button"
                onClick={() => {
                  setAccepted(true)
                  revealConfetti()
                  window.setTimeout(() => scrollTo('characters'), 350)
                }}
              >
                YES <Heart size={15} fill="currentColor" />
              </button>
              <button
                type="button"
                className={`no-button no-attempt-${noAttempts % 3}`}
                onClick={() => {
                  setNoAttempts((attempts) => attempts + 1)
                  setAccepted(false)
                }}
              >
                NO <span aria-hidden="true">😤</span>
              </button>
            </div>
            <p className="game-reaction" aria-live="polite">
              {accepted ? 'YES! The birthday magic is unlocked! ✨' : noAttempts > 0 ? noMessages[(noAttempts - 1) % noMessages.length] : 'Choose wisely... the squad is watching!'}
            </p>
          </div>
          <img className="question-sparkle" src={`${effects}/magic_star.svg`} alt="" aria-hidden="true" />
        </section>

        <section className="story-card character-card" id="characters" aria-labelledby="character-title">
          <CardLabel number="3.">Anime Character Universe</CardLabel>
          <div className="clover-universe">
            <img className="clover-magic-layer" src={`${effects}/sparkles_overlay.gif`} alt="" aria-hidden="true" />
            <div className="clover-heading">
              <span className="clover-seal float"><img src={`${effects}/four_leaf_clover.svg`} alt="" /></span>
              <div>
                <p className="section-eyebrow">BLACK CLOVER SQUAD</p>
                <h2 id="character-title">Birthday, <em>unleashed!</em></h2>
              </div>
            </div>
            <div className={`asta-stage${spellActive ? ' spell-active' : ''}`}>
              <div className="asta-art-placeholder">
                <CharacterArtwork
                  character={selectedGreeting}
                  className="asta-character-art"
                  fallback={<AssetPending>{greeting.name} character animation</AssetPending>}
                />
                <span className="asta-name">{greeting.name.toUpperCase()}</span>
                <span className="asta-subtitle">BLACK CLOVER SQUAD</span>
              </div>
              <span className="sword-slash" aria-hidden="true" />
              <button
                type="button"
                className="spell-button"
                onClick={() => setSpellActive(true)}
                aria-label="Asta raises his Demon-Slayer Sword and casts a birthday spell"
              >
                <Sword size={20} />
                {spellActive ? 'SPELL RELEASED!' : 'TAP TO CAST'}
              </button>
              <button
                type="button"
                className="hidden-clover"
                onClick={() => setSecretRevealed((value) => !value)}
                aria-expanded={secretRevealed}
                aria-label={secretRevealed ? 'Hide the secret birthday message' : 'Reveal the hidden birthday message'}
              >
                <img src={`${effects}/four_leaf_clover.svg`} alt="" />
                <span>{secretRevealed ? 'CLOSE' : 'SECRET'}</span>
              </button>
            </div>
            <div className="squad-buttons" aria-label="Choose a Black Clover birthday greeting">
              {(Object.keys(squadGreetings) as Array<keyof typeof squadGreetings>).map((name) => (
                <button
                  type="button"
                  key={name}
                  className={selectedGreeting === name ? 'selected' : ''}
                  aria-pressed={selectedGreeting === name}
                  onClick={() => {
                    setSelectedGreeting(name)
                    setSecretRevealed(false)
                  }}
                >
                  {squadGreetings[name].name}
                </button>
              ))}
            </div>
            <div className="squad-message" aria-live="polite">
              <GreetingIcon size={16} aria-hidden="true" />
              <p>{secretRevealed ? 'The whole squad says: Happy Birthday! May your next chapter be legendary.' : greeting.line}</p>
              <img src={`${effects}/speech_bubble.svg`} alt="" aria-hidden="true" />
            </div>
            <div className="other-cast">
              <span>OTHER CAMEOS · ART PENDING</span>
              <p>{guestCharacters.join(' · ')}</p>
            </div>
          </div>
        </section>

        <section className="story-card celebration-card" id="celebration" aria-labelledby="celebration-title">
          <CardLabel number="4.">Birthday Celebration</CardLabel>
          <div className="celebration-scene">
            <div className="celebration-copy">
              <p className="section-eyebrow">TODAY IS ALL ABOUT YOU</p>
              <h2 id="celebration-title" className="neon-title">Happy<br />Birthday!</h2>
              <p className="birthday-wish">Wishing you a day full of magic, laughter, and all your favorite things.</p>
              <CharacterArtStrip
                characters={celebrationCharacters}
                className="character-art-strip celebration-cast-art"
                fallback={<AssetPending>Party character animations</AssetPending>}
              />
            </div>
            <div className="cake-wrap">
              <div className="cake">
                <div className="cake-candles">
                  {[0, 1, 2].map((candle) => (
                    <span className={`cake-candle${candlesLit ? '' : ' out'}`} key={candle}>
                      {candlesLit && <i />}
                    </span>
                  ))}
                </div>
                <div className="cake-top" />
                <div className="cake-middle" />
                <div className="cake-bottom" />
              </div>
              <button
                type="button"
                className="cake-button"
                onClick={() => {
                  setCandlesLit((lit) => !lit)
                  revealConfetti()
                }}
              >
                {candlesLit ? 'MAKE A WISH' : 'LIGHT THEM AGAIN'} <Sparkles size={14} />
              </button>
            </div>
          </div>
        </section>

        <section className="story-card gallery-card" id="memories" aria-labelledby="gallery-title">
          <CardLabel number="5.">Photo Gallery</CardLabel>
          <div className="gallery-heading">
            <h2 id="gallery-title" className="handwritten">Our Memories <Heart size={19} /></h2>
            <span className="photo-count">{galleryPhotos.length} PERSONAL PHOTOS</span>
          </div>
          <div className="polaroid-rail">
            {displayedPhotos.map((photoIndex, cardPosition) => {
              const photo = galleryPhotos[photoIndex]
              return (
                <motion.button
                  type="button"
                  key={photo.src}
                  className={`polaroid polaroid-${cardPosition + 1}`}
                  onClick={() => setSelectedPhoto(photoIndex)}
                  whileHover={{ y: -5, rotate: 0 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label={`Open ${photo.caption}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                  <span>{photo.caption}</span>
                </motion.button>
              )
            })}
          </div>
          <div className="gallery-controls">
            <button
              type="button"
              className="round-arrow"
              onClick={() => setGalleryStart((start) => (start - 1 + galleryPhotos.length) % galleryPhotos.length)}
              aria-label="Show previous memory cards"
            >
              <ChevronLeft size={20} />
            </button>
            <span>{String(galleryStart + 1).padStart(2, '0')} / {galleryPhotos.length}</span>
            <button
              type="button"
              className="round-arrow"
              onClick={() => setGalleryStart((start) => (start + 1) % galleryPhotos.length)}
              aria-label="Show next memory cards"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </section>

        <section className="story-card voice-card" id="voice" aria-labelledby="voice-title">
          <CardLabel number="6.">Voice Notes</CardLabel>
          <div className="voice-content">
            <div className="voice-character-placeholder">
              <CharacterArtwork
                character="levi"
                className="levi-character-art"
                fallback={<AssetPending>Captain Levi animation</AssetPending>}
              />
              <span className="levi-name">CAPTAIN<br />LEVI</span>
              <span className="voice-note-sticker bob"><Music2 size={18} /></span>
            </div>
            <div className="voice-message-panel">
              <p className="handwritten">Just a little voice<br />message for you...</p>
              <div className="audio-placeholder">
                <AudioPlaceholder />
                <p>Personal voice recordings haven’t been added yet.</p>
              </div>
              <span className="voice-caption">YOUR VOICE NOTES WILL GO HERE ♡</span>
            </div>
          </div>
        </section>

        <section className="story-card letter-card" id="letter" aria-labelledby="letter-title">
          <CardLabel number="7.">Personal Letter</CardLabel>
          <div className="letter-layout">
            <button
              type="button"
              className={`envelope${letterOpened ? ' opened' : ''}`}
              onClick={() => setLetterOpened((opened) => !opened)}
              aria-expanded={letterOpened}
              aria-label={letterOpened ? 'Close personal letter' : 'Open personal letter'}
            >
              <span className="envelope-flap" />
              <span className="envelope-seal">♥</span>
            </button>
            <div className="letter-paper">
              <h2 id="letter-title" className="handwritten">To my favourite person... <Heart size={16} /></h2>
              <AnimatePresence mode="wait">
                <motion.p
                  key={letterOpened ? 'open' : 'closed'}
                  initial={{ opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="letter-copy"
                >
                  {letterOpened ? initialLetter : 'There is a letter waiting. Tap the envelope to open it.'}
                </motion.p>
              </AnimatePresence>
              <span className="letter-signature">YOUR SIGNATURE GOES HERE</span>
            </div>
          </div>
        </section>

        <section className="story-card final-card" id="final" aria-labelledby="final-title">
          <CardLabel number="8.">Final Surprise</CardLabel>
          <div className="final-scene">
            <img className="final-heart-sticker" src={`${effects}/heart.svg`} alt="" aria-hidden="true" />
            <p className="section-eyebrow">THE BIG FINISH</p>
            <h2 id="final-title" className="neon-title">Happy Birthday!!</h2>
            <p>May all your birthday wishes come true... <Heart size={16} fill="currentColor" /></p>
            <div className="cast-pending-list">
              <CharacterArtStrip
                characters={finalCharacters}
                className="character-art-strip final-cast-art"
                fallback={<AssetPending>Shinchan · Black Clover · Blue Lock · Bleach · Baymax</AssetPending>}
              />
            </div>
            <button type="button" className="pink-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Replay the surprise <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="story-card date-card" id="date-pin" aria-labelledby="date-title">
          <CardLabel number="9.">Date Pin</CardLabel>
          <div className="date-paper">
            <CalendarDays size={25} aria-hidden="true" />
            <h2 id="date-title">Birthday<br />date</h2>
            <p>ADD YOUR DATE</p>
            <span>A special day<br />for a special you ♡</span>
            <small>Date / PIN not provided yet</small>
          </div>
        </section>
      </div>

      <section className="music-dock" id="music" aria-label="Music players">
        <div className="dock-title"><Music2 size={17} /><span>Birthday soundtrack</span></div>
        <audio
          controls
          preload="none"
          src={birthdayTrack}
          onError={() => setAudioMessage('The birthday music file could not be loaded.')}
        >
          Your browser does not support audio playback.
        </audio>
        <audio
          ref={backgroundAudioRef}
          controls
          preload="none"
          src={ambientTrack}
          onPlay={() => {
            setBackgroundPlaying(true)
            setAudioMessage('')
          }}
          onPause={() => setBackgroundPlaying(false)}
          onError={() => setAudioMessage('The background music file could not be loaded.')}
        >
          Your browser does not support audio playback.
        </audio>
        <button type="button" className="dock-top" onClick={() => scrollTo('home')} aria-label="Back to top">
          <ArrowDown size={16} />
        </button>
      </section>

      <footer className="page-footer">
        <span>MADE WITH <Heart size={13} fill="currentColor" /> FOR YOUR BIRTHDAY</span>
        <span>PERSONAL PHOTOS · {galleryPhotos.length} MEMORIES</span>
      </footer>

      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            className="photo-lightbox"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedPhoto(null)
            }}
          >
            <motion.div
              className="lightbox-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Personal photo viewer"
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                className="lightbox-close"
                ref={closePhotoButtonRef}
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo viewer"
              >
                <X size={22} />
              </button>
              <button
                type="button"
                className="lightbox-arrow lightbox-prev"
                onClick={() => changePhoto(-1)}
                aria-label="Previous photo"
              >
                <ArrowLeft size={21} />
              </button>
              <figure>
                <img
                  src={galleryPhotos[selectedPhoto].src}
                  alt={galleryPhotos[selectedPhoto].alt}
                  onTouchStart={handlePhotoTouchStart}
                  onTouchEnd={handlePhotoTouchEnd}
                />
                <figcaption>
                  <span>{galleryPhotos[selectedPhoto].caption}</span>
                  <small>{selectedPhoto + 1} of {galleryPhotos.length} · use arrows or swipe to browse</small>
                </figcaption>
              </figure>
              <button
                type="button"
                className="lightbox-arrow lightbox-next"
                onClick={() => changePhoto(1)}
                aria-label="Next photo"
              >
                <ArrowRight size={21} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function AudioPlaceholder() {
  return (
    <div className="audio-placeholder-icon" aria-hidden="true">
      <span><Play size={16} fill="currentColor" /></span>
      <span className="audio-wave">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</span>
      <span className="audio-time">VOICE NOTE<br />PENDING</span>
    </div>
  )
}

export default App
