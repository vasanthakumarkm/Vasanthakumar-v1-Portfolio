import { Corners, Rich, SectionHeader } from './Chrome'
import { Spotlight } from './ui/Interactive'
import { profile } from '../data/profile'

const phases = ['diagnose', 'instrument', 'adopt', 'sustain']

const specs: [string, string][] = [
  ['experience', `${profile.years} years · amazon`],
  ['focus', 'programme management · operations management'],
  ['response', '< 24 hours'],
  ['status', 'open to work'],
]

// Fixed bar widths read as a scannable barcode without shipping an image.
const barcode = [
  3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 3, 2, 1, 2, 1, 4, 2, 1, 3, 1, 2,
  4, 1,
]

export default function About() {
  return (
    <section id="profile" className="relative scroll-mt-24 border-b border-line-strong bg-panel/25">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          index="001"
          label="Profile card"
          mount="profile"
          ghost="01"
          title={
            <>
              Diagnose. Instrument.{' '}
              <span className="font-serif font-normal italic text-metric">Adopt.</span> Sustain.
            </>
          }
          note="Four moves, in order. The last one is why the first three stick."
        />

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Profile card — photo, identity, record. Matches the Stackbit card. */}
          <Spotlight className="relative flex flex-col border border-line-strong bg-panel/40 p-4 sm:p-5">
            <Corners />

            <div className="flex items-center justify-between gap-3 px-1 pb-4">
              <p className="font-mono text-[11px] tracking-[0.02em] text-accent">
                [ OPERATOR_PROFILE / 001.1 ]
              </p>
              <span className="font-mono text-[9px] tracking-[0.14em] text-zinc-700">
                VK—001
              </span>
            </div>

            {/* Framed portrait, like the reference card. Grows to fill the column on wide screens. */}
            <div className="group relative flex min-h-[320px] flex-col border border-line-strong bg-[#0a0c0b] lg:flex-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-full">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(60%_48%_at_50%_36%,rgba(201,168,76,0.14),transparent_72%)]"
                />
                <img
                  src="/portrait.png"
                  alt={`${profile.name}, ${profile.role}`}
                  className="absolute inset-0 h-full w-full object-contain object-bottom [filter:grayscale(1)_contrast(1.06)_brightness(1.04)] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.015] group-hover:[filter:grayscale(0.85)_contrast(1.08)_brightness(1.06)] lg:object-cover lg:object-top"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,#08090a_0%,rgba(8,9,10,0.35)_12%,transparent_32%)]"
                />
              </div>
              <Corners tone="border-accent/25" />
            </div>

            <div className="px-1 pt-5">
              <div className="flex items-end justify-between gap-4">
                <h3 className="whitespace-nowrap text-[clamp(1.3rem,2.6vw,1.8rem)] font-semibold uppercase leading-none tracking-[0.01em] text-zinc-50">
                  {profile.name}
                </h3>
                <div aria-hidden className="hidden h-6 shrink-0 items-stretch gap-px sm:flex">
                  {barcode.map((width, index) => (
                    <span
                      key={index}
                      style={{ width: `${width}px` }}
                      className="bg-zinc-400/80"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-3 border-t border-line-strong pt-3 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-zinc-500">
                {profile.roleLong}
              </p>

              <dl className="mt-5 space-y-2 font-mono text-[11px]">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                      {label}:
                    </dt>
                    <dd
                      className={
                        label === 'status'
                          ? 'flex items-center gap-2 text-accent'
                          : 'text-right text-zinc-200'
                      }
                    >
                      {label === 'status' && (
                        <span className="h-1.5 w-1.5 bg-accent shadow-[0_0_8px_var(--color-accent)]" />
                      )}
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="px-1 pt-6">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-zinc-700">
                stack
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.skills.slice(0, 10).map((skill) => (
                  <span
                    key={skill}
                    className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Spotlight>

          <div className="flex flex-col gap-4">
            <Spotlight className="relative border border-line-strong bg-panel/40 p-6 sm:p-7">
              <Corners />
              <p className="font-mono text-[11px] tracking-[0.02em] text-accent">
                [ BIOGRAPHY / 001.2 ]
              </p>

              <p className="mt-4 font-mono text-[13px] uppercase leading-relaxed tracking-[0.05em] text-zinc-100">
                Systems over symptoms. Conditions over patches.
              </p>

              <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-zinc-400">
                {profile.bio.map((paragraph) => (
                  <p key={paragraph}>
                    <Rich text={paragraph} />
                  </p>
                ))}
              </div>
            </Spotlight>

            <Spotlight className="relative flex flex-1 flex-col border border-line-strong bg-panel/40 p-6 sm:p-7">
              <Corners />
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.02em] text-accent">
                  [ PRINCIPLES / 001.3 ]
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                  01 → 04
                </span>
              </div>

              <ol className="mt-3 divide-y divide-line">
                {profile.principles.map((principle, index) => (
                  <li
                    key={principle.title}
                    className="grid grid-cols-[1.9rem_1fr] gap-x-3 py-3.5"
                  >
                    <span className="font-mono text-[10px] leading-5 text-metric">
                      0{index + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <h3 className="text-[13.5px] leading-snug text-zinc-100">
                          {principle.title}
                        </h3>
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-zinc-600">
                          {phases[index]}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">
                        <Rich text={principle.description} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Spotlight>
          </div>
        </div>
      </div>
    </section>
  )
}
