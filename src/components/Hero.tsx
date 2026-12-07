import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, Download } from 'lucide-react'
import { Corners, CountUp } from './Chrome'
import { Magnetic } from './ui/Interactive'
import { profile } from '../data/profile'

// Brief plate: cinematic poster type, gold symptom line, portrait plate.

const headline = [
  { text: 'PROCESS IS', tone: 'text-zinc-50' },
  { text: 'A SYMPTOM.', tone: 'text-metric' },
  { text: 'I FIX THE', tone: 'text-zinc-50' },
  { text: 'SYSTEM.', tone: 'text-zinc-50' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const tl = gsap.timeline({ paused: true, delay: 0.1 })

      tl.from('.hero-eyebrow', { opacity: 0, y: 8, duration: 0.5, ease: 'power2.out' })
        .from(
          '.hero-line',
          { yPercent: 115, duration: 1.05, stagger: 0.085, ease: 'power4.out' },
          '-=0.25',
        )
        .from('.hero-sub', { opacity: 0, y: 14, duration: 0.7, ease: 'power2.out' }, '-=0.65')
        .from(
          '.hero-spec',
          { opacity: 0, y: 8, duration: 0.45, stagger: 0.04, ease: 'power2.out' },
          '-=0.45',
        )
        .from('.hero-cta', { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 }, '-=0.35')
        .from(
          '.hero-plate',
          { opacity: 0, xPercent: 6, duration: 1.3, ease: 'power3.out' },
          0.2,
        )
        .from('.hero-rail', { opacity: 0, y: 12, duration: 0.6 }, '-=0.7')

      // The Brief now sits below the Profile section, so play its entrance
      // when it scrolls into view rather than on page load.
      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 80%',
        once: true,
        onEnter: () => tl.play(),
      })

      return () => trigger.kill()
    },
    { scope: ref },
  )

  return (
    <section
      id="brief"
      ref={ref}
      className="relative isolate flex min-h-[100svh] scroll-mt-14 flex-col overflow-hidden pt-16"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0 opacity-35" />
        <div className="absolute left-[-10%] top-[-20%] h-[70vh] w-[70vw] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(163,255,107,0.07),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 h-[60vh] w-[50vw] bg-[radial-gradient(50%_50%_at_70%_60%,rgba(201,168,76,0.09),transparent_70%)]" />
      </div>

      <PortraitPlate />

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
        <div className="pointer-events-none flex flex-1 items-center px-5 sm:px-8 lg:px-12">
          <div className="pointer-events-auto w-full md:max-w-[54%]">
            <p className="hero-eyebrow font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-500">
              <span className="text-accent">[ BRIEF / 002 ]</span>
            </p>

            <h1 className="mt-5 text-[clamp(2.7rem,8.2vw,7.8rem)] font-semibold leading-[0.85] tracking-[-0.05em]">
              {headline.map((line) => (
                <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                  <span className={`hero-line block ${line.tone}`}>{line.text}</span>
                </span>
              ))}
            </h1>

            <p className="hero-sub mt-6 max-w-md text-[15px] leading-relaxed text-zinc-400 sm:text-base">
              {profile.role}. Seven years inside Amazon&rsquo;s global operations — rebuilding the
              systems behind{' '}
              <span className="text-zinc-100">$270M in documented impact</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <span className="hero-spec">{profile.years} years</span>
              <span className="hero-spec hidden h-3 w-px bg-line-strong sm:block" />
              <span className="hero-spec">Dublin, Ireland</span>
              <span className="hero-spec hidden h-3 w-px bg-line-strong sm:block" />
              <span className="hero-spec flex items-center gap-2 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
                open to work
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Magnetic>
                <a
                  href="#work"
                  className="hero-cta group inline-flex items-center gap-2 border-b border-accent/40 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:border-accent"
                >
                  View the record
                  <ArrowDown
                    size={14}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={5}>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-cta group inline-flex items-center gap-2 border-b border-line-strong pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300 transition-colors hover:border-accent/60 hover:text-accent"
                >
                  Download résumé
                  <Download
                    size={14}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="hero-rail border-t border-line-strong bg-ink">
          <div className="grid grid-cols-2 divide-x divide-line-strong sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="ledger-rules px-4 py-4 sm:px-6">
                <p className="font-mono text-[clamp(1.2rem,2.2vw,1.7rem)] leading-none text-metric">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PortraitPlate() {
  const [failed, setFailed] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const plateRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 50, y: 38 })
  const current = useRef({ x: 50, y: 38 })

  // The colour window trails the pointer, so the reveal glides instead of snapping.
  useEffect(() => {
    const el = plateRef.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const tick = () => {
      const ease = reduce ? 1 : 0.05
      current.current.x += (target.current.x - current.current.x) * ease
      current.current.y += (target.current.y - current.current.y) * ease
      el.style.setProperty('--mx', `${current.current.x.toFixed(2)}%`)
      el.style.setProperty('--my', `${current.current.y.toFixed(2)}%`)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const track = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = plateRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    target.current.x = ((event.clientX - rect.left) / rect.width) * 100
    target.current.y = ((event.clientY - rect.top) / rect.height) * 100
  }

  return (
    <div
      ref={plateRef}
      onPointerEnter={() => setRevealed(true)}
      onPointerLeave={() => setRevealed(false)}
      onPointerMove={track}
      style={{ '--mx': '50%', '--my': '38%' } as CSSProperties}
      className="hero-plate absolute bottom-0 right-0 top-16 z-0 hidden w-[46vw] md:block"
    >
      <div className="relative h-full w-full">
        {!failed ? (
          <div
            className={`absolute inset-0 transition-transform duration-[1200ms] ease-out [mask-image:linear-gradient(to_right,transparent_0%,black_9%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_9%)] ${
              revealed ? 'scale-[1.012]' : 'scale-100'
            }`}
          >
            <img
              src="/hero.webp"
              alt={`${profile.name}, ${profile.role}`}
              onError={() => setFailed(true)}
              className="absolute inset-0 h-full w-full object-contain object-bottom [filter:grayscale(1)_sepia(0.16)_contrast(1.05)_brightness(1.02)] drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            />

            {/* Colour copy, revealed only inside the pointer's radial window. */}
            <div aria-hidden className={`hero-color absolute inset-0 ${revealed ? 'is-on' : ''}`}>
              <img
                src="/hero.webp"
                alt=""
                className="h-full w-full object-contain object-bottom [filter:contrast(1.04)_brightness(1.03)_saturate(1.08)]"
              />
            </div>
          </div>
        ) : (
          <div className="absolute bottom-[9%] right-[7%] h-[82%] w-[76%]">
            <div className="absolute inset-0 border border-dashed border-line-strong" />
            <Corners />
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center font-mono text-[16vw] leading-none tracking-tighter text-white/[0.045]"
            >
              VK
            </span>
            <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-700">
              [ fig. 01 · portrait ]
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#08090a_0%,rgba(8,9,10,0.7)_8%,rgba(8,9,10,0.14)_24%,transparent_38%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#08090a_0%,rgba(8,9,10,0.4)_14%,transparent_30%)]" />

        <span className="absolute right-5 top-1/2 origin-right -rotate-90 bg-ink/70 px-2 py-2 font-mono text-[9px] uppercase tracking-[0.34em] text-zinc-500 backdrop-blur-sm">
          fig. 01 — operator, dublin
        </span>
      </div>
    </div>
  )
}
