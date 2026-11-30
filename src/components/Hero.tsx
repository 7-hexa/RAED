import { motion } from 'framer-motion'
import { site } from '../config/site'
import { fadeUp, slideIn, stagger } from '../animations/variants'
import type { KickLiveStatus } from '../hooks/useKickLiveStatus'
import FollowButton from './FollowButton'
import LiveStream from './LiveStream'
import SocialCards from './SocialCards'

interface HeroProps {
  liveStatus: KickLiveStatus
}

export default function Hero({ liveStatus }: HeroProps) {
  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden pt-20 sm:pt-24">
      <div className="relative z-10 flex flex-1 items-center">
        <motion.div
          className="mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-10"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={slideIn} className="gta-wordmark raed-title select-none">
            {site.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 flex max-w-[34rem] flex-wrap items-center gap-x-3 gap-y-1 font-cond text-sm font-semibold uppercase tracking-[0.35em] text-white sm:text-lg"
          >
            <span className="hidden h-px w-8 bg-gold sm:block" aria-hidden="true" />
            {site.tagline.map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                {i > 0 && <span className="text-gold">•</span>}
                {t}
              </span>
            ))}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7">
            <FollowButton />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 pb-6 sm:pb-8">
        <SocialCards />
        <LiveStream status={liveStatus} />
      </div>
    </section>
  )
}
