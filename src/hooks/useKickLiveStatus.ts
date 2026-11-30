import { useEffect, useState } from 'react'
import { kickChannel } from '../config/socials'

export type KickLiveStatus = 'checking' | 'live' | 'offline' | 'unavailable'

interface KickChannelResponse {
  livestream?: unknown
}

export function useKickLiveStatus(): KickLiveStatus {
  const [status, setStatus] = useState<KickLiveStatus>('checking')

  useEffect(() => {
    let active = true

    const fetchChannel = async (url: string): Promise<KickChannelResponse> => {
      const response = await fetch(url, { cache: 'no-store' })
      if (!response.ok) throw new Error(`Kick status ${response.status}`)
      return response.json() as Promise<KickChannelResponse>
    }

    const checkLive = async () => {
      try {
        let channel: KickChannelResponse
        try {
          channel = await fetchChannel(`/kick-api/${kickChannel}`)
        } catch {
          channel = await fetchChannel(`https://kick.com/api/v2/channels/${kickChannel}`)
        }
        if (active) setStatus(channel.livestream ? 'live' : 'offline')
      } catch {
        if (active) setStatus('unavailable')
      }
    }

    void checkLive()
    const timer = window.setInterval(() => void checkLive(), 60_000)
    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [])

  return status
}
