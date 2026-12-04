import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], summary, [data-cursor="hover"]'

/**
 * Site-wide pointer: a lime dot with a trailing reticle that opens on anything
 * clickable. Only mounts for fine pointers, so touch devices keep the native UI.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const hoverCapable = window.matchMedia('(hover: hover)').matches
    if (!fine || !hoverCapable) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const reticle = { ...pointer }
    let frame = 0
    let hovered = false

    const show = () => {
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
      show()

      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE) : null
      const next = Boolean(target)
      if (next !== hovered) {
        hovered = next
        ring.classList.toggle('is-hover', next)
      }
    }

    const onDown = () => ring.classList.add('is-press')
    const onUp = () => ring.classList.remove('is-press')
    const onLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
      ring.classList.remove('is-press')
    }

    const tick = () => {
      const ease = reduce ? 1 : 0.2
      reticle.x += (pointer.x - reticle.x) * ease
      reticle.y += (pointer.y - reticle.y) * ease
      ring.style.transform = `translate3d(${reticle.x}px, ${reticle.y}px, 0)`
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} aria-hidden className="cursor-ring" />
      <div ref={dotRef} aria-hidden className="cursor-dot" />
    </>
  )
}
