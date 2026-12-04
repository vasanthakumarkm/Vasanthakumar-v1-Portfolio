import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

/**
 * Cursor-tracked spotlight. Sets `--mx`/`--my` on the container; the glow is a
 * `::before` layer in `index.css`, so the panel's own children stay above it.
 */
export function Spotlight({
  children,
  className = '',
  spot = 'rgb(201 168 76 / 0.12)',
}: {
  children: ReactNode
  className?: string
  spot?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={move}
      className={`spotlight ${className}`}
      style={{ '--spot': spot } as CSSProperties}
    >
      {children}
    </div>
  )
}

/**
 * Magnetic wrapper. The child eases toward the pointer, then springs home.
 * Disabled under `prefers-reduced-motion`.
 */
export function Magnetic({
  children,
  strength = 7,
  className = '',
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2

    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
  }

  const reset = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`magnetic ${className}`}
    >
      {children}
    </span>
  )
}
