import type { ReactNode } from 'react'

/** Section badge; the line and the label after it only appear when there is a label. */
export function SectionKicker({ number, children }: { number: string; children?: ReactNode }) {
  return <div className="section-kicker"><span className="section-kicker__number">{number}</span>{children && <><span className="section-kicker__line" aria-hidden="true" /><span>{children}</span></>}</div>
}
