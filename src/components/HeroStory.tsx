import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Play } from './Icons'
import { devStory, heroReel } from '../data/portfolio'

const STORY_MS = 7000

/** Slow, darkened background rows of game thumbnails behind the hero. */
export function HeroReel() {
  const rows = [...heroReel, ...heroReel.map(row => [...row.slice(3), ...row.slice(0, 3)])]
  return (
    <div className="hero-reel" aria-hidden="true">
      <div className="hero-reel__track">
        {rows.map((row, r) => (
          <div className="hero-reel__row" key={r}>
            {[0, 1, 2].flatMap(copy => row.map(src => <img key={`${copy}-${src}`} src={src} alt="" width="280" height="175" decoding="async" />))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Splits text into letters that fall into place; `start` offsets the stagger index. */
function drop(text: string, start: number): ReactNode[] {
  let index = start
  return text.split(' ').flatMap((word, w, words) => {
    const letters = [...word].map(char => {
      const i = index++
      const style = { '--i': i, '--r': `${i % 2 ? 9 : -11}deg` } as CSSProperties
      return <span className="drop" style={style} key={i}>{char}</span>
    })
    const node = <span className="drop-word" key={`w${start}-${w}`}>{letters}</span>
    return w < words.length - 1 ? [node, ' '] : [node]
  })
}

export function HeroTitle() {
  return (
    <h1 id="hero-title">
      <span className="visually-hidden">I build things you can play.</span>
      <span aria-hidden="true">
        {drop('I BUILD', 0)}<br />
        <span className="headline-pixel">{drop('THINGS', 6)}</span><br />
        {drop('YOU CAN', 12)} <em>{drop('PLAY.', 18)}</em>
      </span>
    </h1>
  )
}

function withArrow(text: string): ReactNode {
  const [before, after] = text.split('→')
  return after === undefined ? text : <>{before}<span className="story-card__arrow">→</span>{after}</>
}

/** "Now playing" console: chapters of the developer story that advance slowly. */
export function StoryDeck() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const bar = useRef<HTMLSpanElement>(null)
  const elapsed = useRef(0)
  const stopped = paused || hovered || focused
  const total = devStory.length

  useEffect(() => {
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100)
      last = now
      if (!stopped) elapsed.current += dt
      const progress = Math.min(1, elapsed.current / STORY_MS)
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`
      if (progress >= 1) {
        elapsed.current = 0
        setIndex(i => (i + 1) % total)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [stopped, total])

  const go = (next: number) => { elapsed.current = 0; setIndex((next + total) % total) }
  // Resuming moves straight to the next chapter so the change is visible, and drops the
  // hover/focus hold left by the click itself (it comes back when the pointer re-enters).
  const toggle = () => {
    if (!paused) { setPaused(true); return }
    setPaused(false)
    setHovered(false)
    setFocused(false)
    go(index + 1)
  }
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div
      className="story-deck"
      role="region"
      aria-roledescription="carousel"
      aria-label="My story as a developer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={event => { if (event.target.matches(':focus-visible')) setFocused(true) }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      <div className="story-screen" aria-live={stopped ? 'polite' : 'off'}>
        {devStory.map((chapter, i) => (
          <article
            key={chapter.level}
            className={`story-card${i === index ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            aria-hidden={i !== index}
          >
            <div className="story-card__meta"><span className="story-card__level">{chapter.level}</span><span className="story-card__years">{chapter.years}</span></div>
            <p className="story-card__title">{chapter.title}</p>
            <p className="story-card__place">{chapter.place}</p>
            <p className="story-card__text">{chapter.text}</p>
            {chapter.stat && <p className="story-card__stat">{withArrow(chapter.stat)}</p>}
          </article>
        ))}
      </div>
      <div className="story-progress" aria-hidden="true"><span ref={bar} /></div>
      <div className="hero-art__foot story-foot">
        <span className="story-foot__label"><span className="hero-art__dot" /> STORY {pad(index + 1)}/{pad(total)}</span>
        <div className="story-foot__controls">
          {devStory.map((chapter, i) => (
            <button
              type="button"
              key={chapter.level}
              className="story-dot"
              aria-label={`Chapter ${i + 1}: ${chapter.title}`}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => go(i)}
            />
          ))}
          <button type="button" className="story-toggle" aria-label={paused ? 'Play story' : 'Pause story'} onClick={toggle}>
            {paused ? <Play size={14} /> : <span className="story-toggle__pause" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  )
}
