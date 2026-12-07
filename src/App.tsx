import { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

import Nav from './components/Nav'
import Hero from './components/Hero'
import Ledger from './components/Ledger'
import Projects from './components/Projects'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import ChatWidget from './components/ChatWidget'
import Cursor from './components/Cursor'
import { profile } from './data/profile'

gsap.registerPlugin(ScrollTrigger)

/**
 * ReactLenis creates its instance in an effect, so reading `lenisRef.current`
 * from a sibling effect runs too early and leaves `autoRaf: false` without a
 * ticker — which kills wheel scrolling. Reading the context hook re-runs once
 * the instance exists.
 */
function LenisGsapBridge() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    // Lenis is the only scroller; ScrollTrigger reads from it.
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000) // GSAP ticker time is in seconds
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.refresh()

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(tick)
    }
  }, [lenis])

  return null
}

export default function App() {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        anchors: true,
        smoothWheel: !reduceMotion,
      }}
    >
      <LenisGsapBridge />

      <div className="relative min-h-screen overflow-x-clip">
        <Nav />

        <main className="relative z-10">
          <About />
          <Hero />
          <Ledger />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <footer className="relative z-10 border-t border-line-strong">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span>
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </span>
            <span className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              ledger os v1.0 · react · lenis · gsap
            </span>
          </div>
        </footer>

        <ChatWidget />
        <Cursor />
      </div>
    </ReactLenis>
  )
}
