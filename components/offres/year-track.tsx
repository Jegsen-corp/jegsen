"use client"

import { motion } from "framer-motion"
import { EASE, Reveal } from "@/components/motion/reveal"
import { useReducedMotion } from "@/components/motion/use-reduced-motion"
import type { Step } from "@/lib/content/types"
import { cn } from "@/lib/utils"

/*
 * Déroulé de la maintenance : une année d'abonnement, en planning. Une seule frise de douze mois,
 * découpée en trimestres, où chaque étape a sa ligne et son rythme : le démarrage, la surveillance en
 * continu, les corrections au besoin, les bilans trimestriels, puis, réservée au palier Premium, la
 * ligne de l'innovation avec ses deux revues de l'année. Les textes des étapes suivent, numérotés.
 */

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)
const QUARTERS = [3, 6, 9, 12]
const HALVES = [6, 12]

export type Tier = "all" | "premium"

type Lane = { tier: Tier; kind: "start" | "continuous" | "onDemand" | "quarterly" | "innovation"; note: string }

/** Lignes de l'année, dans l'ordre des étapes de la fiche (Mise sous supervision, Surveillance, …). */
const LANES: Lane[] = [
  { tier: "all", kind: "start", note: "Au démarrage" },
  { tier: "all", kind: "continuous", note: "En continu" },
  { tier: "all", kind: "onDemand", note: "Au besoin" },
  { tier: "all", kind: "quarterly", note: "Chaque trimestre" },
  { tier: "premium", kind: "innovation", note: "Tous les six mois" },
]

/** Centre d'un mois sur la frise, en pourcentage de sa largeur. */
const x = (m: number) => `${((m - 0.5) / 12) * 100}%`

export function TierChip({ tier, className }: { tier: Tier; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-[3px] text-[11.5px] font-semibold whitespace-nowrap",
        tier === "all" ? "border border-line-strong text-ink-2" : "bg-gradient-to-r from-brand to-brand-2 text-white",
        className
      )}
    >
      {tier === "all" ? "Standard et Premium" : "Premium"}
    </span>
  )
}

export function YearTrack({ steps }: { steps: Step[] }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--shadow)]">
      {/* En-tête du planning */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line px-[clamp(20px,3vw,32px)] py-5">
        <p className="m-0 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">Une année de maintenance, par workflow</p>
        <div className="flex flex-wrap items-center gap-2">
          <TierChip tier="all" />
          <TierChip tier="premium" />
        </div>
      </div>

      {/* Le planning : une colonne d'étapes, douze mois découpés en trimestres */}
      <div className="px-[clamp(16px,3vw,32px)] pt-6 pb-4" aria-hidden="true">
        <div className="grid gap-y-2 md:grid-cols-[250px_minmax(0,1fr)] md:gap-x-6">
          <span className="hidden md:block" />
          <Axis />
          {steps.map((s, i) => {
            const lane = LANES[i] ?? LANES[LANES.length - 1]
            return (
              <Row key={s.title} index={i} title={s.title} lane={lane} />
            )
          })}
        </div>
      </div>

      {/* Les étapes en clair, pour lire le détail (et pour les lecteurs d'écran) */}
      <ol className="m-0 grid list-none gap-px border-t border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => {
          const lane = LANES[i] ?? LANES[LANES.length - 1]
          const premium = lane.tier === "premium"
          return (
            <li key={s.title} className={cn("bg-surface", premium && "sm:col-span-2")}>
              <Reveal delay={i * 0.05} className={cn("h-full px-[clamp(20px,2.6vw,28px)] py-6", premium && "bg-[linear-gradient(160deg,var(--brand-soft),transparent_70%)]")}>
                <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className={cn("grid size-7 place-items-center rounded-full font-display text-[11.5px] font-bold", premium ? "bg-brand text-white" : "bg-ink text-bg")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[12.5px] font-medium text-ink-3">{lane.note}</span>
                  <span className="sr-only">, palier {lane.tier === "all" ? "Standard et Premium" : "Premium"}</span>
                </div>
                <h3 className="mt-0 mb-2 text-[1.12rem] text-ink">{s.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/** Axe des mois, avec les quatre trimestres. */
function Axis() {
  return (
    <div className="mb-1 px-3">
      <div className="grid grid-cols-4 gap-1">
        {["T1", "T2", "T3", "T4"].map((q) => (
          <span key={q} className="rounded-full bg-bg-2 py-1 text-center text-[11.5px] font-semibold tracking-[0.06em] text-ink-3">
            {q}
          </span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-12 text-center text-[11.5px] text-ink-3 tabular-nums">
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  )
}

function Row({ index, title, lane }: { index: number; title: string; lane: Lane }) {
  const premium = lane.tier === "premium"
  return (
    <>
      <div className="flex items-center gap-3 pt-3 md:pt-0">
        <span className={cn("grid size-6 shrink-0 place-items-center rounded-full font-display text-[10.5px] font-bold", premium ? "bg-brand text-white" : "bg-ink text-bg")}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-[14px] leading-tight font-semibold text-ink">{title}</span>
      </div>
      <div
        className={cn(
          "relative h-14 overflow-hidden rounded-2xl",
          premium ? "bg-[linear-gradient(90deg,#3355ff14,#7a5cff1f)] ring-1 ring-brand/25" : "bg-bg"
        )}
      >
        {/* Séparations des trimestres */}
        <div className="absolute inset-x-3 inset-y-0 grid grid-cols-4">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className={cn("block h-full", k > 0 && "border-l border-dashed border-line-strong")} />
          ))}
        </div>
        <Lane lane={lane} index={index} />
      </div>
    </>
  )
}

function Lane({ lane, index }: { lane: Lane; index: number }) {
  const reduce = useReducedMotion()
  const sweep = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: 1.2, delay: 0.1 + delay + index * 0.06, ease: EASE },
        }
  const pop = (k: number) =>
    reduce
      ? {}
      : {
          initial: { scale: 0, opacity: 0 },
          whileInView: { scale: 1, opacity: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: 0.4, delay: 0.3 + index * 0.06 + k * 0.1, ease: [0.34, 1.56, 0.64, 1] as const },
        }

  switch (lane.kind) {
    case "start":
      return (
        <div className="absolute inset-y-0 right-3 left-3 flex items-center pl-[calc((100%-24px)/24-8px)]">
          <motion.span className="relative grid size-4 place-items-center" {...pop(0)}>
            <span className="absolute inset-[-6px] rounded-full bg-brand/20" />
            <span className="block size-4 rounded-full bg-brand ring-[3px] ring-surface" />
          </motion.span>
          <span className="ml-3 rounded-full border border-line bg-surface px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap text-ink shadow-[var(--shadow)]">
            Mise en production
          </span>
        </div>
      )
    case "continuous":
      return (
        <div className="absolute inset-x-3 top-1/2 -translate-y-1/2">
          <motion.span
            className="block h-2.5 origin-left rounded-full bg-gradient-to-r from-brand to-brand-2 shadow-[0_4px_14px_var(--glow)]"
            {...sweep()}
          />
        </div>
      )
    case "onDemand":
      return (
        <div className="absolute inset-x-3 top-1/2 -translate-y-1/2">
          <motion.span
            className="flex h-7 origin-left items-center rounded-full border border-brand/30 bg-[repeating-linear-gradient(135deg,var(--brand-soft)_0_6px,transparent_6px_12px)] px-3"
            {...sweep()}
          >
            <span className="text-[11.5px] font-semibold whitespace-nowrap text-brand">Dès qu&apos;une anomalie survient</span>
          </motion.span>
        </div>
      )
    case "quarterly":
      return (
        <div className="absolute inset-x-3 inset-y-0">
          {QUARTERS.map((m, k) => (
            <motion.span key={m} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: x(m) }} {...pop(k)}>
              <span className="grid size-7 place-items-center rounded-full bg-time text-white shadow-[0_4px_12px_#0fa58c40] ring-[3px] ring-surface">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
              </span>
            </motion.span>
          ))}
        </div>
      )
    case "innovation":
      return (
        <div className="absolute inset-x-3 inset-y-0">
          {HALVES.map((m, k) => (
            <motion.span key={m} className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center" style={{ left: x(m) }} {...pop(k)}>
              <span className="relative grid size-8 place-items-center">
                <span className="absolute inset-0 rounded-full bg-brand/25 blur-[6px]" />
                <span className="relative block size-3.5 rotate-45 rounded-[3px] bg-gradient-to-br from-brand to-brand-2 ring-[3px] ring-surface" />
              </span>
            </motion.span>
          ))}
          <span className="absolute top-1/2 left-0 hidden -translate-y-1/2 rounded-full bg-surface/90 px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap text-brand sm:block">
            Revue d&apos;innovation
          </span>
        </div>
      )
  }
}
