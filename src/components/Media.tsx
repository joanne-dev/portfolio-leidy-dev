import { useEffect, useState } from 'react'
import { Play } from './Icons'
import type { WorkItem } from '../data/portfolio'

/** Check for local video files while rejecting Vite's fallback HTML response for missing assets. */
export function usePlayableVideo(videoPath: string): boolean {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let active = true
    fetch(videoPath, { method: 'HEAD' })
      .then((response) => {
        const mime = response.headers.get('content-type') || ''
        if (active) setReady(response.ok && /video\//i.test(mime))
      })
      .catch(() => { if (active) setReady(false) })
    return () => { active = false }
  }, [videoPath])
  return ready
}

export function GameVisual({ item, featured = false }: { item: WorkItem; featured?: boolean }) {
  const [imageWorks, setImageWorks] = useState(true)
  useEffect(() => setImageWorks(true), [item.image])
  return (
    <div className={`game-visual accent-${item.accent}${featured ? ' game-visual--featured' : ''}`}>
      <div className="art-orbit art-orbit--one" aria-hidden="true" />
      <div className="art-orbit art-orbit--two" aria-hidden="true" />
      <div className="art-stripes" aria-hidden="true" />
      <div className="art-mono" aria-hidden="true">{item.title.split(' ').map(w => w[0]).join('').slice(0, 3)}</div>
      {imageWorks && <img className="game-visual__image" src={item.image} alt={`${item.title} game screenshot`} loading="lazy" onError={() => setImageWorks(false)} />}
      <div className="game-visual__topline"><span>STAGE {item.number} / {item.category.toUpperCase()}</span><span>+01 XP</span></div>
      {!imageWorks && <div className="game-visual__title">{item.title}</div>}
    </div>
  )
}

export function GameCard({ item, onOpen }: { item: WorkItem; onOpen: (item: WorkItem) => void }) {
  const hasVideo = usePlayableVideo(item.video)
  return (
    <button type="button" className="game-card" onClick={() => onOpen(item)} aria-label={`Explore ${item.title} case study${hasVideo ? ' and watch video' : ''}`}>
      <div className="game-card__image">
        <GameVisual item={item} />
        {item.status === 'demo-pending' && <span className="game-card__pending">DEMO PENDING</span>}
        <span className="game-card__action">{hasVideo ? <Play size={17} /> : <span>↗</span>}</span>
      </div>
      <div className="game-card__bottom"><div><span className="game-card__kind">{item.kind}</span><h3>{item.title}</h3></div><span className="game-card__arrow">▶</span></div>
    </button>
  )
}
