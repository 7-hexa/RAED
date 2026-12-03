import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { kickChannel } from '../config/socials'
import type { KickLiveStatus } from '../hooks/useKickLiveStatus'
import { fadeUp } from '../animations/variants'

interface LiveStreamProps {
  status: KickLiveStatus
}

const statusLabels: Record<KickLiveStatus, string> = {
  checking: 'CHECKING',
  live: 'LIVE NOW',
  offline: 'OFF LIVE',
  unavailable: 'STATUS UNAVAILABLE',
}

export default function LiveStream({ status }: LiveStreamProps) {
  const playerContainerRef = useRef<HTMLDivElement>(null)
  const [playerVisible, setPlayerVisible] = useState(false)
  const isLive = status === 'live'
  const channelUrl = `https://kick.com/${kickChannel}`

  useEffect(() => {
    const container = playerContainerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayerVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100px' },
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.section
      aria-label="Kick live stream"
      className="mx-auto mt-5 w-full max-w-[1100px] px-4 sm:mt-7 sm:px-8"
      variants={fadeUp}
      initial="hidden"
      animate="show"
    >
      <div className="overflow-hidden rounded-xl border border-gold/40 bg-black/90 shadow-[0_0_30px_rgba(255,184,0,0.18)]">
        <div className="flex items-center justify-between gap-3 border-b border-gold/25 px-4 py-3 sm:px-6 sm:py-4">
          <div
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 ${
              isLive ? 'border-green-500/40 bg-green-500/10 text-green-400' : 'border-white/15 bg-white/5 text-zinc-300'
            }`}
            aria-live="polite"
          >
            <span className={`h-2 w-2 rounded-full ${isLive ? 'live-dot bg-green-400' : 'bg-zinc-500'}`} />
            <span className="font-cond text-xs font-bold tracking-wider sm:text-sm">{statusLabels[status]}</span>
          </div>

          <div className="flex min-w-0 items-center gap-3" dir="rtl">
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-1 font-cond text-sm font-bold text-gold transition-colors hover:text-white sm:flex"
              aria-label="Open RAED's Kick channel in a new tab"
            >
              KICK
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div ref={playerContainerRef} className="aspect-video w-full bg-black">
          {playerVisible ? (
            <iframe
              src={`https://player.kick.com/${kickChannel}?autoplay=true&muted=true`}
              title="RAED live stream on Kick"
              className="h-full w-full border-0"
              allow="autoplay; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          ) : (
            <div className="h-full w-full animate-pulse bg-gradient-to-br from-zinc-900 via-black to-zinc-950" aria-hidden="true" />
          )}
        </div>
      </div>
    </motion.section>
  )
}
