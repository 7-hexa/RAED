import { ChevronsRight } from 'lucide-react'

export default function FollowButton() {
  return (
    <a
      href="#socials"
      className="group chamfer inline-block bg-gradient-to-br from-gold via-gold-deep to-gold p-[2px] shadow-[0_0_28px_rgba(255,184,0,0.45)] transition-transform duration-300 hover:scale-[1.04]"
    >
      <span className="chamfer-inner relative flex items-center gap-6 overflow-hidden bg-black/90 px-8 py-3 sm:px-12 sm:py-4">
        <span className="gold-text font-cond text-2xl font-extrabold uppercase tracking-wide sm:text-4xl">
          Follow me
        </span>
        <ChevronsRight className="h-7 w-7 text-gold transition-transform duration-300 group-hover:translate-x-1.5 sm:h-9 sm:w-9" strokeWidth={3} aria-hidden="true" />
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:animate-[shine_0.9s_ease-out] group-hover:opacity-100" />
      </span>
    </a>
  )
}
