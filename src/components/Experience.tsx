import { Rich, SectionHeader } from './Chrome'
import { profile } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 border-b border-line-strong">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          index="004"
          label="Service Record"
          ghost="04"
          title={
            <>
              Five chapters.{' '}
              <span className="block font-serif font-normal italic text-zinc-400">
                One throughline.
              </span>
            </>
          }
          note="Seven years inside Amazon, then a deliberate move into AI evaluation and quality."
        />

        <div className="mt-12">
          {profile.roles.map((role) => (
            <article
              key={role.step}
              className="grid grid-cols-[1.25rem_1fr] gap-4 sm:grid-cols-[2rem_1fr] sm:gap-6"
            >
              <div className="relative flex justify-center">
                <span className="absolute inset-y-0 w-px bg-line-strong" />
                <span className="relative mt-9 h-1.5 w-1.5 bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              </div>

              <div className="border-b border-line pb-8 pt-7">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {role.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                    {role.period}
                  </span>
                </div>

                <h3 className="mt-3 text-lg text-zinc-50 sm:text-xl">{role.title}</h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  {role.company}
                </p>

                <ul className="mt-4 space-y-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-[13px] leading-relaxed text-zinc-400 sm:text-sm"
                    >
                      <span className="mt-[0.55rem] h-1 w-1 shrink-0 bg-accent/50" />
                      <span>
                        <Rich text={highlight} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-px border border-line-strong bg-line-strong lg:grid-cols-3">
          <Registry
            title="Education"
            count={String(profile.education.length).padStart(2, '0')}
            items={profile.education}
            accent="text-zinc-200"
          />
          <Registry
            title="Certifications"
            count={String(profile.certifications.length).padStart(2, '0')}
            items={profile.certifications}
            accent="text-accent"
          />
          <div className="bg-ink p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Recognition
              </p>
              <span className="font-mono text-[9px] text-zinc-600">
                {String(profile.awards.length).padStart(2, '0')}
              </span>
            </div>
            <ul className="mt-5 divide-y divide-line">
              {profile.awards.map((award) => (
                <li key={award} className="flex items-start gap-3 py-3.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-metric" />
                  <span className="text-[13px] leading-snug text-zinc-400">{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

type RegistryProps = {
  title: string
  count: string
  items: { name: string; org: string; year: string; detail?: string }[]
  accent: string
}

function Registry({ title, count, items, accent }: RegistryProps) {
  return (
    <div className="bg-ink p-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{title}</p>
        <span className="font-mono text-[9px] text-zinc-600">{count}</span>
      </div>

      <ul className="mt-5 divide-y divide-line">
        {items.map((item) => (
          <li key={item.name} className="py-3.5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className={`text-[13px] leading-snug ${accent}`}>{item.name}</h3>
              <span className="shrink-0 font-mono text-[9px] text-zinc-600">{item.year}</span>
            </div>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
              {item.org}
            </p>
            {item.detail && (
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-600">{item.detail}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
