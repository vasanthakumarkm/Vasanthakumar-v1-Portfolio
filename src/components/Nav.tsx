import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'

const links = [
  { label: 'Profile', href: '#profile', index: '01' },
  { label: 'Brief', href: '#brief', index: '02' },
  { label: 'Ledger', href: '#ledger', index: '03' },
  { label: 'Work', href: '#work', index: '04' },
  { label: 'Record', href: '#experience', index: '05' },
  { label: 'Contact', href: '#contact', index: '06' },
]

export default function Nav() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="h-px w-full bg-line-strong/60">
        <div ref={bar} className="h-px origin-left scale-x-0 bg-accent" />
      </div>

      <nav className="border-b border-line/70 bg-ink/70 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#profile" className="group flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center border border-line-strong font-mono text-[11px] text-accent transition-colors group-hover:border-accent/60">
              VK
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 md:block">
              {profile.name}
            </span>
          </a>

          <div className="hidden items-center gap-3 sm:flex md:gap-2 lg:gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link group flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <span className="text-[8px] text-zinc-600 transition-colors group-hover:text-accent">
                  {link.index}
                </span>
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              open to work
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="border border-line-strong px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-accent/60 hover:text-accent"
            >
              say hi
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
