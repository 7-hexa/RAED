import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { site } from '../config/site'
import SceneFallback from './SceneFallback'

/**
 * Full-screen cinematic background.
 * The illustration is shown only when video playback is disabled or fails.
 */
export default function Background() {
  const { enabled, videoMp4, videoWebm } = site.background
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(!enabled)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [entered, setEntered] = useState(false)
  const [enterError, setEnterError] = useState('')
  const [introReady, setIntroReady] = useState(false)
  const [loadingPercent, setLoadingPercent] = useState(0)

  useEffect(() => {
    const startedAt = performance.now()
    let frame = 0

    const updateProgress = () => {
      const elapsed = performance.now() - startedAt
      const progress = Math.min(100, Math.floor((elapsed / 2200) * 100))
      setLoadingPercent(progress)

      if (progress < 100) {
        frame = window.requestAnimationFrame(updateProgress)
      } else {
        setIntroReady(true)
      }
    }

    frame = window.requestAnimationFrame(updateProgress)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  // Respect users who prefer reduced motion: start paused.
  useEffect(() => {
    if (!videoRef.current) return
    videoRef.current.pause()
    videoRef.current.currentTime = 0
    videoRef.current.muted = true
    setPaused(true)
  }, [])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play().then(() => setPaused(false)).catch(() => setPaused(true))
    } else {
      v.pause()
      setPaused(true)
    }
  }

  const enterSite = async () => {
    const video = videoRef.current
    if (!video || videoFailed) {
      setEntered(true)
      return
    }

    video.muted = false
    try {
      await video.play()
      setPaused(false)
      setEntered(true)
    } catch {
      video.muted = true
      setEnterError('Could not start video audio. Select ENTER to try again.')
    }
  }

  const showVideo = !videoFailed

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink" aria-hidden={!showVideo}>
        {(!enabled || videoFailed) && <SceneFallback />}

        {showVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay={false}
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => setReady(true)}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={videoMp4} type="video/mp4" />
            <source src={videoWebm} type="video/webm" />
          </video>
        )}

      </div>

      {!entered && (
        <div className="intro-screen fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-black text-center">
          <div className="intro-vignette" aria-hidden="true" />
          <div className="intro-beams" aria-hidden="true" />
          <div className="intro-grain" aria-hidden="true" />

          <div className="relative z-10 flex min-h-[280px] w-full max-w-3xl flex-col items-center justify-center px-6">
            <p className="intro-kicker mb-4 font-cond text-xs tracking-[0.5em] text-gold sm:text-sm">
              RAED EXPERIENCE
            </p>
            <p className="gta-wordmark intro-logo select-none font-display text-7xl leading-none sm:text-9xl">
              {site.name}
            </p>

            {introReady ? (
              <>
                {videoFailed && <p className="font-cond text-xl text-zinc-300">Video unavailable. You can continue without sound.</p>}
                {enterError && <p role="alert" className="font-cond text-lg text-red-400">{enterError}</p>}
                <button
                  type="button"
                  onClick={() => void enterSite()}
                  className="gta-wordmark intro-enter mt-8 border border-gold/80 px-14 py-3 font-display text-3xl transition-all duration-300 hover:bg-gold hover:text-black sm:text-4xl"
                >
                  ENTER
                </button>
              </>
            ) : (
              <div className="mt-10 w-full max-w-[360px]" role="status" aria-label="Loading">
                <div className="mb-3 flex items-center justify-between font-cond text-xs tracking-[0.32em] text-zinc-300">
                  <span>LOADING</span>
                  <span className="intro-percent">{String(loadingPercent).padStart(2, '0')}</span>
                </div>
                <div className="h-[2px] overflow-hidden bg-white/15">
                  <div className="intro-progress h-full bg-gold" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {entered && showVideo && ready && (
        <button
          type="button"
          onClick={toggle}
          className="pointer-events-auto fixed bottom-3 right-3 z-50 grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-black/60 text-gold backdrop-blur hover:bg-black/80"
          aria-label={paused ? 'Play background video' : 'Pause background video'}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </>
  )
}
