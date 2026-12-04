import { ArrowUpRight, Mail } from 'lucide-react'
import { SectionHeader } from './Chrome'
import { Magnetic } from './ui/Interactive'
import { profile } from '../data/profile'

const openRoles = [
  'Programme Manager',
  'Business / Systems Analyst',
  'Transformation Consultant',
  'Process Excellence Lead',
  'Scrum Master / Agile PM',
]

export default function Contact() {
  const linkedin = profile.socials.find((social) => social.label === 'LinkedIn')

  return (
    <section id="contact" className="relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          index="006"
          label="Contact"
          ghost="06"
          title={
            <>
              Open a <span className="font-serif font-normal italic text-accent">channel</span>.
            </>
          }
          note={profile.availability}
        />

        <h2 className="mt-14 max-w-4xl font-serif text-[clamp(2.4rem,6.2vw,5rem)] leading-[0.98] tracking-[-0.01em] text-zinc-50">
          Let&rsquo;s build the next{' '}
          <span className="italic text-metric">operating model</span>.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Magnetic strength={5}>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 border-b border-accent/50 pb-1.5 text-lg text-zinc-100 transition-colors hover:border-accent hover:text-accent sm:text-xl"
            >
              <Mail size={18} className="text-accent" />
              {profile.email}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Magnetic>

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-accent"
            >
              LinkedIn
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>

        <div className="mt-14 grid gap-px border border-line-strong bg-line-strong sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-ink p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              status
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              open to work
            </p>
          </div>
          <div className="bg-ink p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              location
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
              Dublin, Ireland
            </p>
          </div>
          <div className="bg-ink p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              markets
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
              Ireland · Europe · Global
            </p>
          </div>
          <div className="bg-ink p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              response
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
              within 24 hours
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {openRoles.map((role) => (
            <span
              key={role}
              className="border border-accent/25 bg-accent/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent"
            >
              {role}
            </span>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-strong pt-6">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}
          <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
            fintech · pharma · tech · public sector
          </span>
        </div>
      </div>
    </section>
  )
}
