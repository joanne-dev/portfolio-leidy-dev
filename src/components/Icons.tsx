import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function ArrowUpRight({ size = 18, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="M7 17 17 7M8 7h9v9" /></svg>
}
export function ArrowDown({ size = 18, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="M12 3v18m-7-7 7 7 7-7" /></svg>
}
export function Play({ size = 20, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="m8 5 11 7-11 7V5Z" /></svg>
}
export function XIcon({ size = 20, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="M18 6 6 18M6 6l12 12" /></svg>
}
export function MenuIcon({ size = 23, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}
export function Check({ size = 19, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="m5 12 5 5L20 7" /></svg>
}
export function Sparkle({ size = 20, ...props }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}><path d="m12 2 1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2ZM19 18l.6 1.5L21 20l-1.4.5L19 22l-.6-1.5L17 20l1.4-.5L19 18Z" /></svg>
}
