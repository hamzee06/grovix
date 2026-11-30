import type { SVGProps } from 'react'

const p = (props: SVGProps<SVGSVGElement>) => ({
  width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...props,
})

export const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...p(props)}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.6v.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16" /></svg>
)
export const InstagramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...p(props)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.7v.01" /></svg>
)
export const FacebookIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...p(props)}><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V8.9c0-.2.2-.4.4-.4Z" /></svg>
)
export const WhatsappIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...p(props)}><path d="M3 21l1.6-4.9A8.5 8.5 0 1 1 8 19.5L3 21Z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.9-1-.8.7c-.9-.4-1.7-1.200-2.100-2.100l.7-.8-1-1.900L9 9.500Z" /></svg>
)
export const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...p(props)}><path d="M9 19c-4 1.200-4-2-6-2.500m12 5v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12.300 12.300 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" /></svg>
)
