import { CountUp, Rich, SectionHeader } from './Chrome'
import { Spotlight } from './ui/Interactive'
import { profile } from '../data/profile'

const rows = profile.impactHighlights.map((value) => {
  const [amount, ...rest] = value.split(' ')
  return { value: amount, label: rest.join(' ') }
})

export default function Ledger() {
  return (
    <section
      id="ledger"
      className="relative scroll-mt-24 border-y border-line-strong bg-panel/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeader
          index="003"
          label="Ledger"
          ghost="03"
          title={
            <>
              The record,{' '}
              <span className="font-serif font-normal italic text-metric">audited</span>.
            </>
          }
          note="Four outcomes that survived scrutiny. No rounding, no vanity metrics."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <blockquote className="font-serif text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.1] text-zinc-200">
              &ldquo;<Rich text={profile.philosophy} />&rdquo;
            </blockquote>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">
              — operating philosophy
            </p>
          </div>

          <Spotlight className="relative">
            <div className="flex items-center justify-between border-b border-line-strong pb-2 font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-600">
              <span>outcome</span>
              <span>status</span>
            </div>

            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 border-b border-line py-4 transition-colors hover:bg-white/[0.02] sm:grid-cols-[7rem_1fr_auto]"
              >
                <p className="font-mono text-xl text-metric sm:text-2xl">
                  <CountUp value={row.value} />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {row.label}
                </p>
                <span className="col-span-2 mt-1 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600 sm:col-span-1 sm:mt-0">
                  <span className="h-1 w-1 bg-metric" />
                  audited
                </span>
              </div>
            ))}

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
              <span>scope 15+ markets</span>
              <span>window 2017–2025</span>
              <span>entity amazon global operations</span>
            </div>
          </Spotlight>
        </div>
      </div>

      <div className="overflow-hidden border-t border-line-strong py-3">
        <div className="marquee flex w-max gap-8 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-700">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-8" aria-hidden={copy === 1}>
              {profile.markets.map((market) => (
                <span key={`${copy}-${market}`} className="flex items-center gap-8">
                  {market}
                  <span className="h-1 w-1 bg-line-strong" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
