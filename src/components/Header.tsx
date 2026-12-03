import { Home, LayoutGrid, Radio, User } from 'lucide-react'
import { site } from '../config/site'
import { socials } from '../config/socials'
import type { KickLiveStatus } from '../hooks/useKickLiveStatus'

const links = [
  { href: '#home', label: 'Home', Icon: Home },
  { href: '#socials', label: 'Socials', Icon: LayoutGrid },
  { href: '#about', label: 'About', Icon: User },
]

interface HeaderProps {
  liveStatus: KickLiveStatus
}

export default function Header({ liveStatus }: HeaderProps) {
  const isLive = liveStatus === 'live'
  const liveLabel =
    liveStatus === 'live'
      ? 'LIVE NOW'
      : liveStatus === 'offline'
        ? 'OFF LIVE'
        : liveStatus === 'checking'
          ? 'CHECKING'
          : 'STATUS UNKNOWN'

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="relative mx-auto flex h-20 max-w-[1700px] items-center justify-between gap-2 border-b border-gold/40 bg-black px-3 shadow-[0_1px_18px_rgba(255,184,0,0.25)] sm:h-24 sm:px-8">
        <a href="#home" className="group relative flex h-16 w-44 items-center justify-center sm:h-20 sm:w-56" aria-label={`${site.name} home`}>
          <img
            src={`${import.meta.env.BASE_URL}images/rs-pistol.webp`}
            alt={`${site.name} RS pistol logo`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Nav */}
        <nav aria-label="Primary" className="flex items-center">
          <ul className="flex items-center">
            {links.map(({ href, label, Icon }, i) => (
              <li key={href} className="flex items-center">
                {i > 0 && <span className="mx-1 h-5 w-px bg-gold/30 sm:mx-3" aria-hidden="true" />}
                <a
                  href={href}
                  className={`flex items-center gap-2 px-2 py-1 font-cond text-sm font-bold uppercase tracking-[0.12em] transition-colors hover:text-gold sm:text-base ${
                    i === 0 ? 'text-gold' : 'text-white'
                  }`}
                  aria-label={label}
                >
                  <Icon size={20} strokeWidth={1.8} className={i === 0 ? 'text-gold' : ''} />
                  <span className="hidden md:inline">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Live now */}
        <a
          href={socials.find((item) => item.id === 'kick')?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="chamfer bg-gold/70 p-px"
          aria-label={isLive ? 'Watch RAED live on Kick' : 'Open RAED Kick channel'}
        >
          <div className="chamfer-inner flex items-center gap-1.5 bg-black/85 px-2.5 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
            <Radio size={16} className={isLive ? 'live-dot text-gold' : 'text-zinc-500'} />
            <span className="font-cond text-xs font-bold uppercase tracking-wider text-white sm:text-base">
              <span className="hidden sm:inline">{liveLabel}</span>
              <span className="sm:hidden">{isLive ? 'LIVE' : liveStatus === 'offline' ? 'OFF' : '...'}</span>
            </span>
          </div>
        </a>
      </div>
    </header>
  )
}
