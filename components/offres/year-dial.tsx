"use client"

import { useId } from "react"
import { motion } from "framer-motion"
import { useReducedMotion } from "@/components/motion/use-reduced-motion"
import { EASE } from "@/components/motion/reveal"

/*
 * Cadran d'une année d'abonnement, lu comme une horloge : le mois 12 en haut, les mois dans le sens
 * des aiguilles. L'anneau extérieur, c'est la supervision en continu. Les pastilles vertes, les bilans
 * trimestriels. Avec l'innovation (palier Premium), une orbite intérieure porte les deux revues de
 * l'année, aux mois 6 et 12. Même vocabulaire que la sphère et l'horloge de l'accueil.
 */

const C = 100
const R_OUT = 78
const R_IN = 52
const QUARTERS = [3, 6, 9, 12]
const HALVES = [6, 12]

/** Position d'un mois sur un cercle (mois 12 en haut). */
function at(month: number, r: number) {
  const a = (month / 12) * Math.PI * 2 - Math.PI / 2
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) }
}

export function YearDial({ innovation, className }: { innovation: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const id = useId().replace(/:/g, "")
  const grow = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.5 },
          transition: { duration: 1.4, delay, ease: EASE },
        }
  const pop = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { scale: 0, opacity: 0 },
          whileInView: { scale: 1, opacity: 1 },
          viewport: { once: true, amount: 0.5 },
          transition: { duration: 0.45, delay, ease: [0.34, 1.56, 0.64, 1] as const },
        }

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`ring-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--color-brand-2)" />
        </linearGradient>
        <radialGradient id={`halo-${id}`}>
          <stop offset="0" stopColor="var(--brand)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Graduations des douze mois, plus marquées aux trimestres */}
      {Array.from({ length: 12 }, (_, i) => {
        const m = i + 1
        const q = m % 3 === 0
        const a = at(m, R_OUT + 11)
        const b = at(m, R_OUT + (q ? 18 : 15))
        return <line key={m} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--ink-3)" strokeOpacity={q ? 0.7 : 0.35} strokeWidth={q ? 1.6 : 1} strokeLinecap="round" />
      })}

      {/* Supervision : l'anneau, en continu */}
      <circle cx={C} cy={C} r={R_OUT} fill="none" stroke="var(--line-strong)" strokeWidth="7" />
      <motion.circle
        cx={C}
        cy={C}
        r={R_OUT}
        fill="none"
        stroke={`url(#ring-${id})`}
        strokeWidth="7"
        strokeLinecap="round"
        transform={`rotate(-90 ${C} ${C})`}
        {...grow(0.1)}
      />

      {/* Innovation : l'orbite intérieure et les deux revues de l'année */}
      {innovation ? (
        <>
          <circle cx={C} cy={C} r={R_IN} fill="none" stroke="var(--color-brand-2)" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round" />
          {HALVES.map((m, k) => {
            const p = at(m, R_IN)
            return (
              <g key={m}>
                <circle cx={p.x} cy={p.y} r="15" fill={`url(#halo-${id})`} />
                <motion.g style={{ transformOrigin: `${p.x}px ${p.y}px` }} {...pop(0.9 + k * 0.15)}>
                  <rect x={p.x - 6} y={p.y - 6} width="12" height="12" rx="2.5" transform={`rotate(45 ${p.x} ${p.y})`} fill="var(--brand)" />
                </motion.g>
              </g>
            )
          })}
        </>
      ) : null}

      {/* Bilans trimestriels, posés sur l'anneau */}
      {QUARTERS.map((m, k) => {
        const p = at(m, R_OUT)
        return (
          <motion.g key={m} style={{ transformOrigin: `${p.x}px ${p.y}px` }} {...pop(0.5 + k * 0.12)}>
            <circle cx={p.x} cy={p.y} r="8.5" fill="var(--surface)" />
            <circle cx={p.x} cy={p.y} r="6" fill="var(--color-time)" />
            <path d={`M${p.x - 2.6} ${p.y + 0.2} l1.8 1.8 l3.4 -3.6`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        )
      })}

      {/* Centre : la durée de référence */}
      <text x={C} y={C + 4} textAnchor="middle" fontFamily="var(--font-display)" fontSize="38" fontWeight="600" letterSpacing="-1.5" fill="var(--ink)">
        12
      </text>
      <text x={C} y={C + 25} textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--ink-3)">
        mois
      </text>
    </svg>
  )
}

/** Légende du cadran : un repère par rythme. */
export function DialLegend({ innovation }: { innovation: boolean }) {
  const rows = [
    { mark: <span className="block h-1.5 w-5 rounded-full bg-gradient-to-r from-brand to-brand-2" />, label: "Supervision", when: "En continu" },
    {
      mark: <span className="grid size-3.5 place-items-center rounded-full bg-time"><span className="block size-1 rounded-full bg-white" /></span>,
      label: "Bilan des gains",
      when: "Chaque trimestre",
    },
    ...(innovation
      ? [{ mark: <span className="block size-2.5 rotate-45 rounded-[2px] bg-brand shadow-[0_0_0.625rem_var(--brand)]" />, label: "Revue d'innovation", when: "Tous les six mois" }]
      : []),
  ]
  return (
    <ul className="m-0 grid list-none gap-3 p-0">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-3">
          <span aria-hidden="true" className="flex justify-center">
            {r.mark}
          </span>
          <span className="text-[0.8438rem] leading-tight">
            <span className="block font-medium text-ink">{r.label}</span>
            <span className="text-ink-3">{r.when}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
