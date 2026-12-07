import { useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Rich, SectionHeader } from './Chrome'
import { profile } from '../data/profile'

const categories = [
  'All',
  ...Array.from(new Set(profile.projects.map((project) => project.category))),
]

const counts = Object.fromEntries(
  categories.map((category) => [
    category,
    category === 'All'
      ? profile.projects.length
      : profile.projects.filter((project) => project.category === category).length,
  ]),
)

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(profile.projects[0].index)

  const visible = useMemo(
    () =>
      filter === 'All'
        ? profile.projects
        : profile.projects.filter((project) => project.category === filter),
    [filter],
  )

  const changeFilter = (category: string) => {
    setFilter(category)
    const first =
      category === 'All'
        ? profile.projects[0]
        : profile.projects.find((project) => project.category === category)
    if (first) setOpen(first.index)
  }

  return (
    <section id="work" className="relative scroll-mt-24 border-b border-line-strong">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          index="004"
          label="Case Files"
          ghost="04"
          title={
            <>
              {profile.projects.length} records.{' '}
              <span className="font-serif font-normal italic text-zinc-400">
                Every number attached.
              </span>
            </>
          }
          note="Process, quality, automation, and experience — documented end to end."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => changeFilter(category)}
                aria-pressed={active}
                className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-accent bg-accent text-ink'
                    : 'border-line-strong text-zinc-400 hover:border-accent/50 hover:text-accent'
                }`}
              >
                {category}
                <span className={active ? 'text-ink/60' : 'text-zinc-600'}>
                  {String(counts[category]).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 border-t border-line-strong">
          {visible.map((project) => {
            const isOpen = open === project.index

            return (
              <article
                key={project.index}
                className={`relative border-b border-line transition-colors before:absolute before:inset-y-0 before:left-0 before:w-px before:origin-top before:scale-y-0 before:bg-accent/70 before:transition-transform before:duration-300 before:ease-out hover:before:scale-y-100 ${
                  isOpen ? 'bg-panel/50' : 'hover:bg-panel/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? '' : project.index)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 px-3 py-5 text-left sm:grid-cols-[3.5rem_1fr_10rem_5rem_1.5rem] sm:px-4"
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isOpen ? 'text-accent' : 'text-zinc-600'
                    }`}
                  >
                    {project.index}
                  </span>

                  <span className="min-w-0">
                    <span
                      className={`block truncate text-[15px] leading-snug transition-colors sm:text-base ${
                        isOpen ? 'text-zinc-50' : 'text-zinc-300'
                      }`}
                    >
                      {project.title}
                    </span>
                    <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600 sm:hidden">
                      {project.category} · {project.year}
                    </span>
                  </span>

                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500 sm:block">
                    {project.category}
                  </span>
                  <span className="hidden font-mono text-[10px] text-zinc-600 sm:block">
                    {project.year}
                  </span>

                  <span className="justify-self-end text-zinc-500">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-3 pb-7 sm:px-4 sm:pl-[4.5rem]">
                      <p className="font-mono text-[10px] leading-relaxed tracking-[0.04em] text-accent">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                        <Rich text={project.description} />
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-px border border-line-strong bg-line-strong sm:grid-cols-4">
                        {project.kpis.map((kpi) => (
                          <div
                            key={kpi.label}
                            className="ledger-rules bg-ink px-4 py-3 transition-colors hover:bg-panel-2"
                          >
                            <p className="font-mono text-lg leading-none text-metric">
                              {kpi.value}
                            </p>
                            <p className="mt-2 font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-zinc-600">
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
          {String(visible.length).padStart(2, '0')} of {profile.projects.length} records shown · select a row to expand
        </p>
      </div>
    </section>
  )
}
