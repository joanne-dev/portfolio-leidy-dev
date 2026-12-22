import { Children, useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

interface CarouselProps {
  /** Accessible name of the group, e.g. "NFL mini-games". */
  label: string
  /** Singular noun used in the arrow labels and the announcement: "project", "screenshot". */
  itemName?: string
  /** Classes of the existing grid. The track keeps them, so the desktop and tablet layout does not change. */
  trackClassName: string
  children: ReactNode
}

const pad = (value: number) => String(value).padStart(2, '0')
const scrollBehavior = (): ScrollBehavior => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
const isScrollable = (track: HTMLElement) => track.scrollWidth - track.clientWidth > 1

/**
 * Wraps a card grid. Above the phone breakpoint the track is the original grid and the controls are
 * hidden by CSS. On phones the same track becomes a horizontal scroll-snap strip with previous/next
 * arrows and a "02 / 07" counter. Swiping is native scrolling, so a swipe never fires a card's click
 * and vertical page scrolling is left alone.
 */
export function Carousel({ label, itemName = 'project', trackClassName, children }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const count = Children.count(children)

  // The current slide is the one nearest the start of the visible area; at the end of the track it is the last one.
  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const slides = Array.from(track.children) as HTMLElement[]
    if (!slides.length || !isScrollable(track)) { setIndex(0); return }
    const left = track.scrollLeft
    if (left >= track.scrollWidth - track.clientWidth - 2) { setIndex(slides.length - 1); return }
    let nearest = 0
    slides.forEach((slide, i) => { if (Math.abs(slide.offsetLeft - left) < Math.abs(slides[nearest].offsetLeft - left)) nearest = i })
    setIndex(nearest)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const schedule = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; measure() }) }
    track.addEventListener('scroll', schedule, { passive: true })
    const resize = new ResizeObserver(schedule)
    resize.observe(track)
    return () => {
      track.removeEventListener('scroll', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [measure])

  const goTo = (target: number, moveFocus = false) => {
    const track = trackRef.current
    const slide = track?.children[target] as HTMLElement | undefined
    if (!track || !slide) return
    track.scrollTo({ left: slide.offsetLeft, behavior: scrollBehavior() })
    if (moveFocus) {
      const focusable = slide.matches('a, button') ? slide : slide.querySelector<HTMLElement>('a, button')
      focusable?.focus({ preventScroll: true })
    }
  }

  // Left/right arrow keys move between cards, but only while the track is a strip (never in the grid layout).
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const track = trackRef.current
    if (!track || !isScrollable(track)) return
    const focused = Array.from(track.children).findIndex(slide => slide.contains(document.activeElement))
    const from = focused === -1 ? index : focused
    const target = Math.min(count - 1, Math.max(0, from + (event.key === 'ArrowRight' ? 1 : -1)))
    event.preventDefault()
    goTo(target, true)
  }

  const atStart = index <= 0
  const atEnd = index >= count - 1
  const step = (delta: number) => {
    if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return
    goTo(index + delta)
  }

  return (
    <div className="carousel" role="group" aria-label={label}>
      <div className={`${trackClassName} carousel__track`} ref={trackRef} onKeyDown={onKeyDown}>{children}</div>
      {count > 1 && (
        <div className="carousel__controls">
          {/* aria-disabled instead of disabled, so keyboard focus is not lost at either end */}
          <button type="button" className="carousel__arrow" aria-label={`Previous ${itemName}`} aria-disabled={atStart} onClick={() => step(-1)}><span aria-hidden="true">◀</span></button>
          <p className="carousel__count">
            <span aria-hidden="true"><b>{pad(index + 1)}</b> / {pad(count)}</span>
            <span className="visually-hidden" aria-live="polite">{itemName} {index + 1} of {count}</span>
          </p>
          <button type="button" className="carousel__arrow" aria-label={`Next ${itemName}`} aria-disabled={atEnd} onClick={() => step(1)}><span aria-hidden="true">▶</span></button>
        </div>
      )}
    </div>
  )
}
