"use client"

import type { ReactNode } from "react"
import { Reveal } from "@/components/motion/reveal"
import type { Step } from "@/lib/content/types"

/*
 * Déroulé de la maintenance, sobre : une liste à lire d'un trait. Pour chaque étape, à gauche le
 * rythme (dès le premier jour, en continu, au besoin, chaque trimestre, tous les six mois) avec un
 * petit repère, à droite le titre et le texte. Des filets fins, beaucoup d'air, rien à cliquer.
 * La dernière étape, réservée au palier Premium, le dit d'une simple mention.
 */

type Meta = { when: string; mark: ReactNode; premium?: boolean }

const META: Meta[] = [
  { when: "Dès le premier jour", mark: <span className="block size-2.5 rounded-full bg-brand ring-4 ring-brand-soft" /> },
  { when: "En continu", mark: <span className="block h-1.5 w-5 rounded-full bg-brand" /> },
  { when: "Au besoin", mark: <span className="block size-2.5 rounded-full border-2 border-brand" /> },
  { when: "Chaque trimestre", mark: <span className="block size-2.5 rounded-full bg-time" /> },
  { when: "Tous les six mois", mark: <span className="block size-2.5 rotate-45 rounded-[2px] bg-brand-2" />, premium: true },
]

export function YearTrack({ steps }: { steps: Step[] }) {
  return (
    <ol className="m-0 list-none border-t border-line p-0">
      {steps.map((s, i) => {
        const m = META[i] ?? META[META.length - 1]
        return (
          <li key={s.title} className="border-b border-line">
            <Reveal
              delay={i * 0.05}
              className="grid gap-x-[clamp(24px,5vw,80px)] gap-y-3 py-[clamp(24px,3vw,36px)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]"
            >
              <div className="flex items-center gap-3 md:items-start md:pt-1.5">
                <span aria-hidden="true" className="grid w-5 shrink-0 place-items-center md:mt-[9px]">
                  {m.mark}
                </span>
                <p className="m-0 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] leading-snug font-medium tracking-[-0.02em] text-ink-3">{m.when}</p>
              </div>
              <div className="md:max-w-[62ch]">
                <h3 className="mt-0 mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug text-ink">
                  {s.title}
                  {m.premium ? (
                    <span className="rounded-full border border-brand/30 px-2 py-[1px] font-sans text-[11.5px] font-semibold tracking-normal text-brand">Premium</span>
                  ) : null}
                </h3>
                <p className="m-0 text-[16px] leading-relaxed text-ink-2">{s.text}</p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
