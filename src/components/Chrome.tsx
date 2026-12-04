import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Four hairline corner ticks that frame a panel. */
export function Corners({ tone = 'border-line-strong' }: { tone?: string }) {
  const positions = [
    'left-0 top-0 border-l border-t',
    'right-0 top-0 border-r border-t',
    'left-0 bottom-0 border-l border-b',
    'right-0 bottom-0 border-r border-b',
  ]

  return (
    <>
      {positions.map((position) => (
        <span
          key={position}
          aria-hidden
          className={`pointer-events-none absolute h-2.5 w-2.5 ${position} ${tone}`}
        />
      ))}
    </>
  )
}

/** A dim terminal line that opens each chapter. */
export function MountLine({ path }: { path: string }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-600">
      <span className="text-accent">›</span> open ./{path}
    </p>
  )
}

type SectionHeaderProps = {
  index: string
  label: string
  title: ReactNode
  note?: string
  ghost?: string
  mount?: string
}

export function SectionHeader({
  index,
  label,
  title,
  note,
  ghost,
  mount,
}: SectionHeaderProps) {
  return (
    <div className="relative">
      <MountLine path={mount ?? label.toLowerCase().replace(/\s+/g, '-')} />

      {ghost && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-1 -top-20 select-none font-mono text-[clamp(7rem,17vw,15rem)] leading-none tracking-tighter text-white/[0.035] sm:-top-28"
        >
          {ghost}
        </span>
      )}

      <p className="relative mt-7 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
        [ {label} / {index} ]
      </p>

      <div className="relative mt-4 flex flex-col gap-5 border-t border-line-strong pt-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="max-w-3xl text-[clamp(1.9rem,4.4vw,3.2rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-zinc-50">
          {title}
        </h2>
        {note && (
          <p className="max-w-xs shrink-0 font-mono text-[11px] leading-relaxed text-zinc-500">
            <Rich text={note} />
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * Counts a metric up from zero when it enters view.
 * Handles "$270M", "52K", "50+" without needing a numeric data field.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const parts = value.match(/^([^\d]*)(\d+)(.*)$/)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || !parts) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const target = Number(parts[2])
      const counter = { n: 0 }
      const render = () => {
        el.textContent = `${parts[1]}${Math.round(counter.n)}${parts[3]}`
      }

      // The final value stays in the DOM until the trigger fires, so a missed
      // trigger can never leave a zero on screen.
      const tween = gsap.fromTo(
        counter,
        { n: 0 },
        {
          n: target,
          duration: 1.7,
          ease: 'power2.out',
          paused: true,
          immediateRender: false,
          onUpdate: render,
        },
      )

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 94%',
        once: true,
        onEnter: () => tween.play(),
      })

      return () => {
        trigger.kill()
        tween.kill()
      }
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}

const richPattern = /\[\[(.+?)\]\]|\{\{(.+?)\}\}/g

/**
 * Renders inline emphasis from profile copy:
 * `[[key term]]` → gold text, `{{hard metric}}` → gold chip.
 */
export function Rich({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let cursor = 0

  for (const match of text.matchAll(richPattern)) {
    const start = match.index ?? 0
    if (start > cursor) nodes.push(text.slice(cursor, start))

    if (match[1] !== undefined) {
      nodes.push(
        <span key={start} className="hl">
          {match[1]}
        </span>,
      )
    } else if (match[2] !== undefined) {
      nodes.push(
        <span key={start} className="hl-chip">
          {match[2]}
        </span>,
      )
    }

    cursor = start + match[0].length
  }

  if (cursor < text.length) nodes.push(text.slice(cursor))

  return <>{nodes}</>
}
