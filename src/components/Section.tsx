import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative z-10 border-t border-gold/30 px-5 py-20 sm:px-10">
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="gold-text font-display text-5xl italic sm:text-6xl">{title}</h2>
        <div className="mt-2 h-1 w-24 bg-gradient-to-r from-gold to-transparent" />
        <div className="mt-6 font-cond text-xl leading-relaxed text-zinc-300 sm:text-2xl">{children}</div>
      </motion.div>
    </section>
  )
}
