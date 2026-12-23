import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Mail,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import CharacterArtwork from './components/CharacterArtwork'
import { animeSquadCards } from './data/animeSquadCards'
import { birthdayConfig } from './data/birthdayConfig'
import { characterAssets, type CharacterAssetId } from './data/characterAssets'
import { galleryPhotos } from './data/gallery'
import { isBirthdayPinValid } from './data/pinValidation'
import './App.css'

const effects = '/Anime_Birthday_Assets_Pack/Anime_Birthday_Assets_Pack/07_Custom_Effects'

const storyScreens = [
  { id: 'entrance', label: 'Entrance' },
  { id: 'pin', label: 'Birthday PIN' },
  { id: 'reveal', label: 'Birthday Reveal' },
  { id: 'game', label: 'YES/NO Game' },
  { id: 'characters', label: 'Anime Universe' },
  { id: 'celebration', label: 'Birthday Celebration' },
  { id: 'gallery', label: 'Photo Gallery' },
  { id: 'audio', label: 'Voice Notes & Music' },
  { id: 'letter', label: 'Personal Letter' },
  { id: 'final', label: 'Final Surprise' },
] as const

type ScreenId = (typeof storyScreens)[number]['id']

type CharacterProfile = {
  id: CharacterAssetId
  name: string
  series: string
  greeting: string
  reaction: string
}

const characters: CharacterProfile[] = [
  {
    id: 'shinchan',
    name: 'Shinchan',
    series: 'CRAYON SHIN-CHAN',
    greeting: 'Ready for a birthday full of laughs, dancing, and cake?',
    reaction: 'Shinchan has officially approved the cake-first plan.',
  },
  {
    id: 'asta',
    name: 'Asta',
    series: 'BLACK CLOVER',
    greeting: birthdayConfig.blackCloverGreetings.asta.line,
    reaction: 'Asta is powering up a birthday spell. Never give up!',
  },
  {
    id: 'yuno',
    name: 'Yuno',
    series: 'BLACK CLOVER',
    greeting: birthdayConfig.blackCloverGreetings.yuno.line,
    reaction: 'A gentle wind carries Yuno’s birthday wishes your way.',
  },
  {
    id: 'noelle',
    name: 'Noelle',
    series: 'BLACK CLOVER',
    greeting: birthdayConfig.blackCloverGreetings.noelle.line,
    reaction: 'Noelle sends a wave of birthday wishes.',
  },
  {
    id: 'levi',
    name: 'Captain Levi',
    series: 'ATTACK ON TITAN',
    greeting: 'Keep the day tidy, save room for cake, and enjoy your birthday.',
    reaction: 'Captain Levi has inspected the celebration. It passes.',
  },
  {
    id: 'isagi',
    name: 'Isagi',
    series: 'BLUE LOCK',
    greeting: 'This is your moment. Make today a winning one.',
    reaction: 'Isagi has found the perfect play: celebrate you.',
  },
  {
    id: 'bachira',
    name: 'Bachira',
    series: 'BLUE LOCK',
    greeting: 'Let the birthday fun run wild!',
    reaction: 'Bachira is bringing playful energy to the party.',
  },
  {
    id: 'nagi',
    name: 'Nagi',
    series: 'BLUE LOCK',
    greeting: 'A birthday sounds like a good excuse to relax and eat cake.',
    reaction: 'Nagi votes for a low-effort, high-cake celebration.',
  },
  {
    id: 'ichigo',
    name: 'Ichigo Kurosaki',
    series: 'BLEACH',
    greeting: 'Protect the cake. Your birthday celebration starts now.',
    reaction: 'Ichigo is ready to defend the birthday cake.',
  },
  {
    id: 'baymax',
    name: 'Baymax',
    series: 'BIG HERO 6',
    greeting: 'I am here to wish you a happy birthday.',
    reaction: 'Baymax recommends a birthday hug and a little rest.',
  },
  {
    id: 'gojo',
    name: 'Gojo Satoru',
    series: 'JUJUTSU KAISEN',
    greeting: 'A little infinity, a lot of birthday energy.',
    reaction: 'Gojo has made sure the birthday magic is limitless.',
  },
  {
    id: 'nezuko',
    name: 'Nezuko',
    series: 'DEMON SLAYER',
    greeting: 'Wishing you a gentle day full of warmth and happy surprises.',
    reaction: 'Nezuko sends a quiet, heartfelt birthday wish.',
  },
  {
    id: 'zenitsu',
    name: 'Zenitsu',
    series: 'DEMON SLAYER',
    greeting: 'May your birthday be filled with courage, laughter, and cake.',
    reaction: 'Zenitsu is cheering extra loudly for your special day.',
  },
  {
    id: 'denki',
    name: 'Denki Kaminari',
    series: 'MY HERO ACADEMIA',
    greeting: 'Hope your birthday is charged with fun and good surprises.',
    reaction: 'Denki brings an extra spark to your birthday wishes.',
  },
  {
    id: 'sakamoto',
    name: 'Taro Sakamoto',
    series: 'SAKAMOTO DAYS',
    greeting: 'Wishing you a relaxed birthday with plenty of cake.',
    reaction: 'Sakamoto gives your birthday plan a quiet thumbs-up.',
  },
]

const squadCharacterIds = new Set(animeSquadCards.flatMap(({ characters: ids }) => ids))
const additionalCharacters = characters.filter(({ id }) => !squadCharacterIds.has(id))

const audioTracks = [
  { id: 'birthday', ...birthdayConfig.audio.birthday },
  { id: 'ambient', ...birthdayConfig.audio.ambient },
] as const

const finalArtwork: CharacterAssetId[] = ['baymax', 'rihitk']

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainingSeconds}`
}

function App() {
  const prefersReducedMotion = useReducedMotion()
  const [activeScreen, setActiveScreen] = useState<ScreenId>('entrance')
  const [unlocked, setUnlocked] = useState(false)
  const [pinValue, setPinValue] = useState('')
  const [pinError, setPinError] = useState('')
  const [pinChecking, setPinChecking] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterAssetId>('asta')
  const [characterReacted, setCharacterReacted] = useState(false)
  const [candlesLit, setCandlesLit] = useState([true, true, true])
  const [wishMade, setWishMade] = useState(false)
  const [confettiVisible, setConfettiVisible] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [letterOpened, setLetterOpened] = useState(false)
  const [finalMessageRevealed, setFinalMessageRevealed] = useState(false)
  const [activeTrack, setActiveTrack] = useState(0)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioVolume, setAudioVolume] = useState(0.7)
  const [audioTime, setAudioTime] = useState(0)
  const [audioDuration, setAudioDuration] = useState(0)
  const [audioError, setAudioError] = useState('')

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const pinTimerRef = useRef<number | null>(null)
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null)
  const galleryOpenRef = useRef<HTMLButtonElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  const screenIndex = storyScreens.findIndex(({ id }) => id === activeScreen)
  const currentCharacter = characters.find(({ id }) => id === selectedCharacter) ?? characters[1]
  const currentAudio = audioTracks[activeTrack]
  const currentPhoto = galleryPhotos[galleryIndex]

  const selectCharacter = (character: CharacterAssetId) => {
    setSelectedCharacter(character)
    setCharacterReacted(false)
  }

  useEffect(() => {
    document.title = 'AnimeVerse — Your Birthday Surprise'
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = audioVolume
  }, [audioVolume])

  useEffect(() => {
    if (!confettiVisible) return
    const timeout = window.setTimeout(() => setConfettiVisible(false), 1900)
    return () => window.clearTimeout(timeout)
  }, [confettiVisible])

  useEffect(() => () => {
    if (pinTimerRef.current !== null) window.clearTimeout(pinTimerRef.current)
  }, [])

  useEffect(() => {
    if (!lightboxOpen) return
    const previousOverflow = document.body.style.overflow
    const galleryOpener = galleryOpenRef.current
    document.body.style.overflow = 'hidden'
    lightboxCloseRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      if (event.key === 'ArrowLeft') {
        setGalleryIndex((index) => (index - 1 + galleryPhotos.length) % galleryPhotos.length)
      }
      if (event.key === 'ArrowRight') {
        setGalleryIndex((index) => (index + 1) % galleryPhotos.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      galleryOpener?.focus()
    }
  }, [lightboxOpen])

  const goTo = (screen: ScreenId) => {
    const targetIndex = storyScreens.findIndex(({ id }) => id === screen)
    if (targetIndex > 1 && !unlocked) return
    setActiveScreen(screen)
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  const goBack = () => {
    if (screenIndex <= 0) return
    goTo(storyScreens[screenIndex - 1].id)
  }

  const goNext = () => {
    if (activeScreen === 'game' || activeScreen === 'final') return
    if (activeScreen === 'pin' && !unlocked) return
    if (activeScreen === 'letter' && !letterOpened) return
    const nextScreen = storyScreens[screenIndex + 1]
    if (nextScreen) goTo(nextScreen.id)
  }

  const resetJourney = () => {
    if (pinTimerRef.current !== null) window.clearTimeout(pinTimerRef.current)
    audioRef.current?.pause()
    if (audioRef.current) audioRef.current.currentTime = 0
    setAudioPlaying(false)
    setActiveScreen('entrance')
    setUnlocked(false)
    setPinValue('')
    setPinError('')
    setPinChecking(false)
    setNoAttempts(0)
    setSelectedCharacter('asta')
    setCharacterReacted(false)
    setCandlesLit([true, true, true])
    setWishMade(false)
    setGalleryIndex(0)
    setLightboxOpen(false)
    setLetterOpened(false)
    setFinalMessageRevealed(false)
    setConfettiVisible(false)
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  const validatePin = (value: string) => {
    if (pinTimerRef.current !== null) window.clearTimeout(pinTimerRef.current)
    setPinChecking(true)
    setPinError('')
    pinTimerRef.current = window.setTimeout(() => {
      pinTimerRef.current = null
      setPinChecking(false)
      if (!isBirthdayPinValid(value)) {
        setPinValue('')
        setPinError('That code did not open the surprise. Try again.')
        return
      }

      setPinValue('')
      setUnlocked(true)
      setActiveScreen('reveal')
      setConfettiVisible(true)
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }, prefersReducedMotion ? 20 : 320)
  }

  const updatePin = (value: string) => {
    if (pinChecking) return
    const sanitized = value.replace(/\D/g, '').slice(0, 4)
    setPinValue(sanitized)
    setPinError('')
    if (sanitized.length === 4) validatePin(sanitized)
  }

  const clearPin = () => {
    if (pinTimerRef.current !== null) window.clearTimeout(pinTimerRef.current)
    setPinChecking(false)
    setPinValue('')
    setPinError('')
  }

  const deletePinDigit = () => {
    if (pinChecking) return
    setPinValue((value) => value.slice(0, -1))
    setPinError('')
  }

  const playConfetti = () => setConfettiVisible(true)

  const chooseYes = () => {
    setActiveScreen('characters')
    playConfetti()
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  const changePhoto = (direction: -1 | 1) => {
    setGalleryIndex((index) => (index + direction + galleryPhotos.length) % galleryPhotos.length)
  }

  const toggleCandle = (index: number) => {
    setCandlesLit((candles) => candles.map((lit, candleIndex) => candleIndex === index ? !lit : lit))
    setWishMade(false)
  }

  const makeWish = () => {
    setCandlesLit([false, false, false])
    setWishMade(true)
    playConfetti()
  }

  const toggleAudio = async () => {
    const audio = audioRef.current
    if (!audio) return
    setAudioError('')

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setAudioPlaying(false)
        setAudioError('This track could not be played. Try selecting it again.')
      }
    } else {
      audio.pause()
    }
  }

  const selectTrack = (index: number) => {
    if (index === activeTrack) return
    audioRef.current?.pause()
    if (audioRef.current) audioRef.current.currentTime = 0
    setAudioPlaying(false)
    setAudioTime(0)
    setAudioDuration(0)
    setAudioError('')
    setActiveTrack(index)
  }

  const seekAudio = (value: string) => {
    const time = Number(value)
    if (!Number.isFinite(time)) return
    if (audioRef.current) audioRef.current.currentTime = time
    setAudioTime(time)
  }

  const handlePhotoTouchStart = (event: React.TouchEvent<HTMLImageElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handlePhotoTouchEnd = (event: React.TouchEvent<HTMLImageElement>) => {
    if (touchStartX.current === null) return
    const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (Math.abs(distance) > 45) changePhoto(distance > 0 ? -1 : 1)
    touchStartX.current = null
  }

  const motionDuration = prefersReducedMotion ? 0.01 : 0.36

  return (
    <div className="birthday-site">
      <div className="cosmic-backdrop" aria-hidden="true">
        <span className="cosmic-star star-a">✦</span>
        <span className="cosmic-star star-b">✧</span>
        <span className="cosmic-star star-c">✦</span>
        <span className="cosmic-star star-d">✧</span>
      </div>

      <header className="topbar">
        <button type="button" className="brand" onClick={resetJourney} aria-label="Home — restart the birthday surprise">
          <span className="brand-crown">♕</span>
          <span><i>Anime</i>Verse</span>
          <Home size={15} aria-hidden="true" />
        </button>
        <div className="story-progress">
          <span>{String(screenIndex + 1).padStart(2, '0')} / {storyScreens.length}</span>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Birthday story progress"
            aria-valuemin={1}
            aria-valuemax={storyScreens.length}
            aria-valuenow={screenIndex + 1}
          >
            <span style={{ width: `${((screenIndex + 1) / storyScreens.length) * 100}%` }} />
          </div>
          <span className="progress-title">{storyScreens[screenIndex]?.label}</span>
        </div>
        <button
          type="button"
          className="sound-toggle"
          onClick={() => void toggleAudio()}
          aria-label={audioPlaying ? 'Pause birthday music' : 'Play birthday music'}
          aria-pressed={audioPlaying}
        >
          {audioPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>{audioPlaying ? 'Sound on' : 'Sound off'}</span>
        </button>
      </header>

      {confettiVisible && (
        <img
          className="confetti-burst"
          src={`${effects}/confetti_overlay.gif`}
          alt=""
          aria-hidden="true"
        />
      )}

      <main className="story-main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={activeScreen}
            className={`story-screen screen-${activeScreen}`}
            aria-labelledby={`${activeScreen}-title`}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            transition={{ duration: motionDuration, ease: 'easeOut' }}
          >
            {activeScreen === 'entrance' && (
              <>
                <div className="entrance-copy">
                  <p className="eyebrow">A LITTLE ANIME MAGIC</p>
                  <p className="handwritten greeting-line">HEY <em>YOU!!</em></p>
                  <h1 id="entrance-title" className="display-title">Stop right there...</h1>
                  <p className="screen-description">A tiny surprise has been waiting just for you.</p>
                  <button type="button" className="primary-button" onClick={() => goTo('pin')}>
                    OPEN YOUR BIRTHDAY SURPRISE <Heart size={17} fill="currentColor" />
                  </button>
                </div>
                <div className="entrance-art">
                  <CharacterArtwork character="shinchan" className="shinchan-art" />
                  <img className="sticker-star" src={`${effects}/magic_star.svg`} alt="" aria-hidden="true" />
                </div>
                <div className="screen-footnote"><Sparkles size={14} /> YOUR STORY STARTS HERE</div>
              </>
            )}

            {activeScreen === 'pin' && (
              <div className="pin-card">
                <div className="screen-icon"><CalendarDays size={23} /></div>
                <p className="eyebrow">A LITTLE SECRET CODE</p>
                <h1 id="pin-title" className="screen-title">Birthday date</h1>
                <p className="date-instruction">{birthdayConfig.date.fallbackLabel}</p>
                <p className="date-whisper">A special day<br />for a special you <Heart size={13} fill="currentColor" /></p>

                <div className="pin-display-wrap">
                  <label className="pin-display" htmlFor="birthday-pin">
                    <span className="sr-only">Enter your four-digit birthday PIN</span>
                    {Array.from({ length: 4 }, (_, index) => (
                      <span className={`pin-slot${pinValue[index] ? ' filled' : ''}`} key={index}>
                        {pinValue[index] ? '●' : '·'}
                      </span>
                    ))}
                    <input
                      id="birthday-pin"
                      className="pin-input"
                      type="password"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={4}
                      value={pinValue}
                      disabled={pinChecking}
                      onChange={(event) => updatePin(event.currentTarget.value)}
                      aria-describedby="pin-feedback"
                      aria-label="Four-digit birthday PIN"
                    />
                  </label>
                </div>

                <div className="pin-keypad" aria-label="Numeric PIN keypad">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                    <button
                      type="button"
                      key={digit}
                      onClick={() => updatePin(`${pinValue}${digit}`)}
                      disabled={pinChecking || pinValue.length >= 4}
                      aria-label={`Enter digit ${digit}`}
                    >
                      {digit}
                    </button>
                  ))}
                  <button type="button" className="key-clear" onClick={clearPin} disabled={pinChecking} aria-label="Clear PIN">
                    CLEAR
                  </button>
                  <button
                    type="button"
                    onClick={() => updatePin(`${pinValue}0`)}
                    disabled={pinChecking || pinValue.length >= 4}
                    aria-label="Enter digit 0"
                  >
                    0
                  </button>
                  <button type="button" className="key-clear" onClick={deletePinDigit} disabled={pinChecking} aria-label="Delete last digit">
                    DELETE
                  </button>
                </div>
                <p id="pin-feedback" className={`pin-feedback${pinError ? ' has-error' : ''}`} role="status" aria-live="polite">
                  {pinChecking ? 'Checking your birthday date…' : pinError || 'Enter the four-digit birthday date.'}
                </p>
              </div>
            )}

            {activeScreen === 'reveal' && (
              <div className="reveal-layout">
                <div className="reveal-copy">
                  <p className="eyebrow">YOU UNLOCKED THE SURPRISE</p>
                  <h1 id="reveal-title" className="birthday-title">HAPPY<br /><em>BIRTHDAY!!</em></h1>
                  <p className="screen-description">Gojo is here to kick off your birthday story with a little limitless magic.</p>
                  <button type="button" className="primary-button" onClick={goNext}>
                    LET THE SURPRISE BEGIN <ArrowRight size={17} />
                  </button>
                </div>
                <div className="gojo-stage">
                  <span className="energy-ring ring-one" />
                  <span className="energy-ring ring-two" />
                  <CharacterArtwork character="gojo" className="gojo-art" />
                  <span className="gojo-caption">GOJO SATORU · JUJUTSU KAISEN</span>
                </div>
              </div>
            )}

            {activeScreen === 'game' && (
              <div className="game-card">
                <p className="eyebrow">THE SQUAD HAS A QUESTION</p>
                <h1 id="game-title" className="handwritten game-intro">I have made something<br />for you...</h1>
                <p className="game-prompt">Do you wanna see it?</p>
                <div className="game-actions">
                  <motion.button
                    type="button"
                    className="primary-button"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    onClick={chooseYes}
                  >
                    YES <Heart size={16} fill="currentColor" />
                  </motion.button>
                  <motion.button
                    type="button"
                    className={`secondary-button no-attempt-${noAttempts % 3}`}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    onClick={() => setNoAttempts((attempts) => attempts + 1)}
                  >
                    NO <span aria-hidden="true">🥺</span>
                  </motion.button>
                </div>
                <p className="game-reaction" aria-live="polite">
                  {noAttempts > 0
                    ? birthdayConfig.interactions.noMessages[(noAttempts - 1) % birthdayConfig.interactions.noMessages.length]
                    : birthdayConfig.interactions.choosePrompt}
                </p>
              </div>
            )}

            {activeScreen === 'characters' && (
              <div className="character-experience">
                <div className="character-heading">
                  <h1 id="characters-title" className="screen-title">Anime Universe</h1>
                  <p className="screen-description">Choose a character to hear their birthday message.</p>
                </div>
                <div className="character-squad-grid" aria-label="Anime character cards">
                  {animeSquadCards.map((card) => (
                    <article key={card.id} className="character-squad-card">
                      <h2 className="squad-card-title">{card.title}</h2>
                      <div className="squad-card-characters">
                        {card.characters.map((characterId) => (
                          <button
                            type="button"
                            key={characterId}
                            className={`squad-character-button${selectedCharacter === characterId ? ' selected' : ''}`}
                            aria-pressed={selectedCharacter === characterId}
                            aria-label={`Hear ${characterAssets[characterId].name}'s birthday message`}
                            onClick={() => selectCharacter(characterId)}
                          >
                            <CharacterArtwork
                              character={characterId}
                              className="squad-character-gif"
                              loading="lazy"
                            />
                            <span>{characterAssets[characterId].name}</span>
                          </button>
                        ))}
                      </div>
                      {card.characters.includes(selectedCharacter) && (
                        <div className="squad-message" aria-live="polite">
                          <p className="eyebrow">{currentCharacter.series} · {currentCharacter.name}</p>
                          <p className="character-dialogue">
                            {characterReacted ? currentCharacter.reaction : currentCharacter.greeting}
                          </p>
                          <button
                            type="button"
                            className="secondary-button greeting-button"
                            onClick={() => setCharacterReacted((reacted) => !reacted)}
                          >
                            {characterReacted ? 'HEAR THE GREETING AGAIN' : 'GET A BIRTHDAY GREETING'}
                            <Sparkles size={15} />
                          </button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
                {additionalCharacters.length > 0 && (
                  <section className="additional-character-messages" aria-labelledby="more-character-messages">
                    <h2 id="more-character-messages" className="additional-character-title">More character messages</h2>
                    <p className="character-art-note">
                      These characters have birthday messages, but no matching animated artwork was supplied.
                    </p>
                    <div className="character-selector" role="group" aria-label="Characters with messages only">
                      {additionalCharacters.map((character) => (
                        <button
                          type="button"
                          key={character.id}
                          className={selectedCharacter === character.id ? 'selected' : ''}
                          aria-pressed={selectedCharacter === character.id}
                          onClick={() => selectCharacter(character.id)}
                        >
                          {character.name}
                        </button>
                      ))}
                    </div>
                    {!squadCharacterIds.has(selectedCharacter) && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedCharacter}
                          className="character-message"
                          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                          transition={{ duration: motionDuration }}
                        >
                          <p className="eyebrow">{currentCharacter.series}</p>
                          <h3>{currentCharacter.name}</h3>
                          <p className="character-dialogue" aria-live="polite">
                            {characterReacted ? currentCharacter.reaction : currentCharacter.greeting}
                          </p>
                          <button
                            type="button"
                            className="secondary-button greeting-button"
                            onClick={() => setCharacterReacted((reacted) => !reacted)}
                          >
                            {characterReacted ? 'HEAR THE GREETING AGAIN' : 'GET A BIRTHDAY GREETING'}
                            <Sparkles size={15} />
                          </button>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </section>
                )}
              </div>
            )}

            {activeScreen === 'celebration' && (
              <div className="celebration-layout">
                <div className="celebration-copy">
                  <p className="eyebrow">TODAY IS ALL ABOUT YOU</p>
                  <h1 id="celebration-title" className="birthday-title">Happy<br /><em>Birthday!</em></h1>
                  <p className="screen-description">{birthdayConfig.celebration.wish}</p>
                  <p className="wish-status" aria-live="polite">
                    {wishMade ? 'Your birthday wish is on its way!' : 'Tap each candle, then make a wish.'}
                  </p>
                  <button type="button" className="primary-button" onClick={wishMade ? () => setCandlesLit([true, true, true]) : makeWish}>
                    {wishMade ? 'LIGHT THE CANDLES AGAIN' : 'MAKE A WISH'} <Sparkles size={16} />
                  </button>
                </div>
                <div className="cake-scene">
                  <div className="cake" aria-label="Birthday cake with three candles">
                    <div className="candles">
                      {candlesLit.map((lit, index) => (
                        <button
                          type="button"
                          className={`candle${lit ? ' lit' : ''}`}
                          key={index}
                          onClick={() => toggleCandle(index)}
                          aria-label={`${lit ? 'Extinguish' : 'Light'} candle ${index + 1}`}
                          aria-pressed={lit}
                        >
                          {lit && <span className="flame" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                    <div className="cake-tier cake-top" />
                    <div className="cake-tier cake-middle" />
                    <div className="cake-tier cake-bottom" />
                    <div className="cake-plate" />
                  </div>
                  <span className="cake-sticker sticker-left">✦</span>
                  <span className="cake-sticker sticker-right">♡</span>
                </div>
              </div>
            )}

            {activeScreen === 'gallery' && (
              <div className="gallery-experience">
                <div className="gallery-heading">
                  <p className="eyebrow">LITTLE MOMENTS, KEPT CLOSE</p>
                  <h1 id="gallery-title" className="screen-title">Our Memories</h1>
                  <p className="screen-description">Your personal photos, one memory at a time.</p>
                </div>
                <div className="memory-viewer">
                  <button type="button" className="round-arrow" onClick={() => changePhoto(-1)} aria-label="Previous photo">
                    <ChevronLeft size={22} />
                  </button>
                  <motion.button
                    type="button"
                    className="memory-photo"
                    key={currentPhoto.src}
                    ref={galleryOpenRef}
                    initial={{ opacity: 0, rotate: -1 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ duration: motionDuration }}
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open full-size ${currentPhoto.caption}`}
                  >
                    <img src={currentPhoto.src} alt={currentPhoto.alt} decoding="async" />
                    <span>{currentPhoto.caption}</span>
                  </motion.button>
                  <button type="button" className="round-arrow" onClick={() => changePhoto(1)} aria-label="Next photo">
                    <ChevronRight size={22} />
                  </button>
                </div>
                <p className="photo-counter" aria-live="polite">
                  {String(galleryIndex + 1).padStart(2, '0')} <span>/</span> {galleryPhotos.length}
                </p>
                <button type="button" className="text-button" onClick={() => setLightboxOpen(true)}>
                  OPEN FULL-SIZE PHOTO <ArrowRight size={14} />
                </button>
              </div>
            )}

            {activeScreen === 'audio' && (
              <div className="audio-experience">
                <div className="audio-heading">
                  <div className="screen-icon"><Music2 size={22} /></div>
                  <p className="eyebrow">A SOUNDTRACK FOR YOUR DAY</p>
                  <h1 id="audio-title" className="screen-title">Voice Notes &amp; Music</h1>
                  <p className="screen-description">Your supplied birthday tracks are ready. Personal voice recordings have not been added yet.</p>
                </div>
                <div className="audio-player">
                  <div className="track-art"><Music2 size={28} /></div>
                  <div className="track-details">
                    <span className="eyebrow">{currentAudio.id === 'birthday' ? 'BIRTHDAY TRACK' : 'AMBIENT TRACK'}</span>
                    <strong>{currentAudio.label}</strong>
                  </div>
                  <div className="track-selection" role="group" aria-label="Choose a music track">
                    {audioTracks.map((track, index) => (
                      <button
                        type="button"
                        key={track.id}
                        className={activeTrack === index ? 'selected' : ''}
                        aria-pressed={activeTrack === index}
                        onClick={() => selectTrack(index)}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                  <div className="audio-seek">
                    <input
                      type="range"
                      min="0"
                      max={audioDuration || 0}
                      step="1"
                      value={Math.min(audioTime, audioDuration || 0)}
                      onChange={(event) => seekAudio(event.currentTarget.value)}
                      aria-label="Track playback position"
                      disabled={!audioDuration}
                    />
                    <div><span>{formatTime(audioTime)}</span><span>{formatTime(audioDuration)}</span></div>
                  </div>
                  <div className="audio-controls">
                    <button type="button" className="play-button" onClick={() => void toggleAudio()} aria-label={audioPlaying ? 'Pause track' : 'Play track'}>
                      {audioPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                    </button>
                    <label className="volume-control">
                      {audioVolume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
                      <span className="sr-only">Volume</span>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={audioVolume}
                        onChange={(event) => setAudioVolume(Number(event.currentTarget.value))}
                        aria-label="Music volume"
                      />
                    </label>
                  </div>
                </div>
                <p className="audio-status" role="status" aria-live="polite">
                  {audioError || (audioPlaying ? 'Music is playing. Sound stays available as you move through the story.' : 'Music will only play when you press the play button.')}
                </p>
              </div>
            )}

            {activeScreen === 'letter' && (
              <div className={`letter-experience${letterOpened ? ' letter-opened' : ''}`}>
                <p className="eyebrow">A NOTE, JUST FOR YOU</p>
                <h1 id="letter-title" className="screen-title">{birthdayConfig.letter.title}</h1>
                <button
                  type="button"
                  className="envelope"
                  onClick={() => setLetterOpened((opened) => !opened)}
                  aria-expanded={letterOpened}
                  aria-label={letterOpened ? 'Close personal letter' : 'Open personal letter'}
                >
                  <span className="envelope-flap" />
                  <span className="envelope-seal"><Mail size={21} /></span>
                </button>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={letterOpened ? 'open' : 'closed'}
                    className="letter-paper"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: motionDuration }}
                  >
                    <p>{letterOpened ? birthdayConfig.letter.body : birthdayConfig.letter.closedPrompt}</p>
                    {letterOpened && <span>{birthdayConfig.letter.signature}</span>}
                  </motion.div>
                </AnimatePresence>
                <p className="letter-hint" aria-live="polite">
                  {letterOpened ? 'Tap the envelope to close your letter.' : 'Tap the envelope to open your letter.'}
                </p>
              </div>
            )}

            {activeScreen === 'final' && (
              <div className="final-experience">
                <p className="eyebrow">THE BIG FINISH</p>
                <h1 id="final-title" className="birthday-title">Happy<br /><em>Birthday!!</em></h1>
                <p className="screen-description">{birthdayConfig.finalMessage}</p>
                <div className="final-cast" role="group" aria-label="Baymax and Rihitk birthday artwork">
                  {finalArtwork.map((character) => (
                    <CharacterArtwork key={character} character={character} className="final-character-art" />
                  ))}
                </div>
                <AnimatePresence>
                  {finalMessageRevealed && (
                    <motion.p
                      className="final-secret"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      {birthdayConfig.interactions.secretMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
                <div className="final-actions">
                  <button type="button" className="primary-button" onClick={() => setFinalMessageRevealed((revealed) => !revealed)}>
                    {finalMessageRevealed ? 'HIDE THE LAST MESSAGE' : 'ONE LAST SURPRISE'} <Heart size={16} />
                  </button>
                  <button type="button" className="text-button" onClick={resetJourney}>
                    REPLAY THE STORY <RotateCcw size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      {activeScreen !== 'entrance' && (
        <nav className="screen-navigation" aria-label="Story navigation">
          <button type="button" className="nav-button back-button" onClick={goBack}>
            <ArrowLeft size={16} /> BACK
          </button>
          {activeScreen !== 'game' && activeScreen !== 'final' && (
            <button
              type="button"
              className="nav-button next-button"
              onClick={goNext}
              disabled={(activeScreen === 'pin' && !unlocked) || (activeScreen === 'letter' && !letterOpened)}
              aria-label="Continue to the next birthday experience"
            >
              CONTINUE <ArrowRight size={16} />
            </button>
          )}
        </nav>
      )}

      <footer className="page-footer">
        <span>MADE WITH <Heart size={12} fill="currentColor" /> FOR YOUR BIRTHDAY</span>
        <span>{storyScreens[screenIndex]?.label.toUpperCase()}</span>
      </footer>

      <audio
        ref={audioRef}
        className="audio-engine"
        src={currentAudio.src}
        preload="none"
        onPlay={() => setAudioPlaying(true)}
        onPause={() => setAudioPlaying(false)}
        onTimeUpdate={(event) => setAudioTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setAudioDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setAudioDuration(event.currentTarget.duration)}
        onEnded={() => setAudioPlaying(false)}
        onError={() => {
          setAudioPlaying(false)
          setAudioError('The selected music file could not be loaded.')
        }}
        aria-label={currentAudio.label}
      />

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="photo-lightbox"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setLightboxOpen(false)
            }}
          >
            <motion.div
              className="lightbox-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Personal photo viewer"
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
              transition={{ duration: motionDuration }}
            >
              <button
                type="button"
                className="lightbox-close"
                ref={lightboxCloseRef}
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo viewer"
              >
                <X size={22} />
              </button>
              <button type="button" className="lightbox-arrow" onClick={() => changePhoto(-1)} aria-label="Previous photo">
                <ChevronLeft size={23} />
              </button>
              <figure>
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  onTouchStart={handlePhotoTouchStart}
                  onTouchEnd={handlePhotoTouchEnd}
                />
                <figcaption>
                  <span>{currentPhoto.caption}</span>
                  <small>{galleryIndex + 1} of {galleryPhotos.length}</small>
                </figcaption>
              </figure>
              <button type="button" className="lightbox-arrow" onClick={() => changePhoto(1)} aria-label="Next photo">
                <ChevronRight size={23} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
