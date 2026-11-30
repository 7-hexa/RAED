import type { SVGProps } from 'react'
import { HandHeart } from 'lucide-react'
import type { SocialId } from '../config/socials'

type P = SVGProps<SVGSVGElement>

export const KickIcon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="#53FC18" d="M2 2h6v5h2V5h2V2h6v6h-2v2h-2v4h2v2h2v6h-6v-3h-2v-2H8v5H2z" />
  </svg>
)

export const TikTokIcon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="#25F4EE" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 1 0 5.3 6.1V8.6a7.8 7.8 0 0 0 4.4 1.4V6.7A4.7 4.7 0 0 1 16.6 2z" transform="translate(-0.8 -0.6)" />
    <path fill="#FE2C55" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 1 0 5.3 6.1V8.6a7.8 7.8 0 0 0 4.4 1.4V6.7A4.7 4.7 0 0 1 16.6 2z" transform="translate(0.8 0.6)" />
    <path fill="#fff" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 1 0 5.3 6.1V8.6a7.8 7.8 0 0 0 4.4 1.4V6.7A4.7 4.7 0 0 1 16.6 2z" />
  </svg>
)

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#FEDA77" />
        <stop offset="0.35" stopColor="#F58529" />
        <stop offset="0.6" stopColor="#DD2A7B" />
        <stop offset="1" stopColor="#515BD4" />
      </linearGradient>
    </defs>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="url(#ig-g)" strokeWidth="2.2" />
    <circle cx="12" cy="12" r="4.4" fill="none" stroke="url(#ig-g)" strokeWidth="2.2" />
    <circle cx="17.4" cy="6.6" r="1.3" fill="#DD2A7B" />
  </svg>
)

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="10" fill="#25D366" />
    <path fill="#25D366" d="M2.2 21.8l1.6-5 3.4 3.4z" />
    <path fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M8.6 7.6c.3-.3.7-.2.9.1l.8 1.7c.1.3 0 .5-.2.7l-.5.6c.8 1.5 2 2.6 3.5 3.4l.6-.6c.2-.2.5-.3.7-.1l1.6.9c.3.2.4.6.2.9-.5 1-1.5 1.5-2.6 1.2-3-.8-5.3-3.1-6.1-6-.2-1.1.2-2 1.1-2.8z" />
  </svg>
)

export const DiscordIcon = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path
      fill="#5865F2"
      d="M19.6 5.3A16.6 16.6 0 0 0 15.5 4l-.5 1.1a15 15 0 0 0-6 0L8.5 4a16.6 16.6 0 0 0-4.1 1.3C1.8 9.1 1.1 12.8 1.4 16.4A16.5 16.5 0 0 0 6.4 19l1.1-1.5c-.6-.2-1.2-.5-1.7-.8l.4-.3c3.2 1.5 6.7 1.5 9.9 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.5a16.5 16.5 0 0 0 5-2.6c.4-4.2-.7-7.9-3.3-11.1zM8.7 14.2c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"
    />
  </svg>
)

export function SocialIcon({ id, className }: { id: SocialId; className?: string }) {
  switch (id) {
    case 'kick':
      return <KickIcon className={className} />
    case 'tiktok':
      return <TikTokIcon className={className} />
    case 'instagram':
      return <InstagramIcon className={className} />
    case 'whatsapp':
      return <WhatsAppIcon className={className} />
    case 'discord':
      return <DiscordIcon className={className} />
    case 'support':
      return <HandHeart className={className} color="#FFB800" strokeWidth={2} aria-hidden="true" />
  }
}
