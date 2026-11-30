import { site } from '../config/site'
import Background from '../components/Background'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Section from '../components/Section'
import { useKickLiveStatus } from '../hooks/useKickLiveStatus'

export default function HomePage() {
  const liveStatus = useKickLiveStatus()

  return (
    <>
      <Background />
      <Header liveStatus={liveStatus} />
      <main>
        <Hero liveStatus={liveStatus} />
        <Section id="about" title="ABOUT">
          <p>
            {site.name} is a gamer, streamer and content creator. Join the stream, catch the clips and be part of the
            community.
          </p>
        </Section>
      </main>
      <footer className="relative z-10 border-t border-gold/30 py-6 text-center font-cond text-sm uppercase tracking-widest text-zinc-300">
        © {new Date().getFullYear()} {site.name} · {site.logo}
      </footer>
    </>
  )
}
