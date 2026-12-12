"use client"

import type { ReactNode } from "react"
import { Reveal } from "@/components/motion/reveal"
import type { Step } from "@/lib/content/types"

/*
 * Déroulé de la maintenance, sobre : une liste à lire d'un trait. Pour chaque étape, à gauche le
 * rythme (dès le premier jour, en continu, au besoin, chaque trimestre, tous les six mois) avec un
 * petit repère, à droite le titre et le texte. Des filets fins, beaucoup d'air, rien à cliquer.
 * La dernière étape, le maintien en condition d'innovation (palier Premium), sort du rang : un
 * panneau teinté au liseré dégradé, un halo discret, le rythme en dégradé et deux repères.
 */

type Meta = { when: string; mark: ReactNode; premium?: boolean }

const META: Meta[] = [
  { when: "Dès le premier jour", mark: <span className="block size-2.5 rounded-full bg-brand ring-4 ring-brand-soft" /> },
  { when: "En continu", mark: <span className="block h-1.5 w-5 rounded-full bg-brand" /> },
  { when: "Au besoin", mark: <span className="block size-2.5 rounded-full border-2 border-brand" /> },
  { when: "Chaque trimestre", mark: <span className="block size-2.5 rounded-full bg-time" /> },
  {
    when: "Tous les six mois",
    mark: <span className="block size-3 rotate-45 rounded-[0.1875rem] bg-gradient-to-br from-brand to-brand-2 shadow-[0_0_0_0.3125rem_#7a5cff1f,0_0_1.125rem_#7a5cff80]" />,
    premium: true,
  },
]

const MCI_FACTS = ["Revue d'innovation chaque semestre", "Améliorations mises en place, sans nouveau projet"]

const GRID =
  "grid gap-x-[clamp(1.5rem,5vw,5rem)] gap-y-3 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]"

function Mark({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="grid w-5 shrink-0 place-items-center md:mt-[0.5625rem]">
      {children}
    </span>
  )
}

function PremiumStep({ step, meta, delay }: { step: Step; meta: Meta; delay: number }) {
  return (
    <li className="pt-[clamp(1.25rem,2.5vw,1.75rem)]">
      <Reveal delay={delay}>
        <div className="relative rounded-[1.5rem] bg-[linear-gradient(135deg,#3355ff66,#7a5cff59_45%,#0b0d1214_100%)] p-px shadow-[0_1.5rem_3.75rem_-1.875rem_#3355ff59] md:-mx-8">
          <div className="relative overflow-hidden rounded-[1.4375rem] bg-[linear-gradient(160deg,#f3f4ff,#ffffff_55%)] px-5 py-[clamp(1.5rem,3vw,2.25rem)] md:px-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full bg-[radial-gradient(closest-side,#7a5cff2e,#3355ff14_55%,transparent)]"
            />
            <div className={`relative ${GRID}`}>
              <div className="flex items-center gap-3 md:items-start md:pt-1.5">
                <Mark>{meta.mark}</Mark>
                <p className="m-0 bg-gradient-to-r from-brand to-brand-2 bg-clip-text font-display text-[clamp(1.15rem,1.8vw,1.45rem)] leading-snug font-semibold tracking-[-0.02em] text-transparent">
                  {meta.when}
                </p>
              </div>
              <div className="md:max-w-[62ch]">
                <h3 className="mt-0 mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug text-ink">
                  {step.title}
                  <span className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-2.5 py-[2px] font-sans text-[0.7188rem] font-semibold tracking-normal text-white">
                    Premium
                  </span>
                </h3>
                <p className="m-0 text-[1rem] leading-relaxed text-ink-2">{step.text}</p>
                <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                  {MCI_FACTS.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-3 py-1 text-[0.8125rem] font-medium text-ink-2"
                    >
                      <span aria-hidden="true" className="block size-1.5 rotate-45 rounded-[1px] bg-brand-2" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </li>
  )
}

export function YearTrack({ steps }: { steps: Step[] }) {
  return (
    <ol className="m-0 list-none border-t border-line p-0">
      {steps.map((s, i) => {
        const m = META[i] ?? META[META.length - 1]
        if (m.premium) return <PremiumStep key={s.title} step={s} meta={m} delay={i * 0.05} />
        return (
          <li key={s.title} className="border-b border-line">
            <Reveal delay={i * 0.05} className={`${GRID} py-[clamp(1.5rem,3vw,2.25rem)]`}>
              <div className="flex items-center gap-3 md:items-start md:pt-1.5">
                <Mark>{m.mark}</Mark>
                <p className="m-0 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] leading-snug font-medium tracking-[-0.02em] text-ink-3">{m.when}</p>
              </div>
              <div className="md:max-w-[62ch]">
                <h3 className="mt-0 mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug text-ink">
                  {s.title}
                </h3>
                <p className="m-0 text-[1rem] leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
