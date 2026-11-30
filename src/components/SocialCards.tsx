import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { socials } from '../config/socials'
import { fadeUp, stagger } from '../animations/variants'
import { SocialIcon } from './BrandIcons'

export default function SocialCards() {
  return (
    <motion.ul
      id="socials"
      aria-label="Social links"
      className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6"
      variants={stagger}
      initial="hidden"
      animate="show"
    >
      {socials.map((s) => (
        <motion.li key={s.id} variants={fadeUp}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            className="group relative block"
          >
            {/* golden frame */}
            <div className="chamfer bg-gradient-to-br from-gold via-gold-deep to-gold p-[2px] shadow-[0_0_24px_rgba(255,184,0,0.35)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_0_40px_rgba(255,208,0,0.7)] group-focus-visible:-translate-y-1.5">
              <div className="chamfer-inner glass relative flex h-28 flex-col items-center justify-center gap-1.5 overflow-hidden sm:h-36">
                {/* diagonal texture */}
                <div className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(115deg,transparent_0_18px,rgba(255,184,0,0.12)_18px_20px)]" />
                {/* hover shine */}
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold/25 to-transparent opacity-0 group-hover:animate-[shine_0.9s_ease-out] group-hover:opacity-100" />
                <SocialIcon id={s.id} className="relative h-9 w-9 transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12" />
                <span className="relative px-2 text-center font-cond text-xl font-extrabold uppercase leading-[0.95] tracking-wide text-white sm:text-2xl">
                  {s.label}
                </span>
                <ArrowUpRight
                  size={18}
                  className="absolute right-3 top-3 text-gold opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
            </div>
          </a>
        </motion.li>
      ))}
    </motion.ul>
  )
}
