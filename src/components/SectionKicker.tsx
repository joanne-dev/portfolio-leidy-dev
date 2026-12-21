import type { ReactNode } from 'react'

export function SectionKicker({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-kicker"><span className="section-kicker__number">{number}</span><span className="section-kicker__line" aria-hidden="true" /><span>{children}</span></div>
}
