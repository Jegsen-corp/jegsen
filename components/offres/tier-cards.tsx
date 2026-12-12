import { Reveal } from "@/components/motion/reveal"
import { LinkButton } from "@/components/site/links"
import { formatEuros } from "@/lib/content/offers-data"
import type { OfferTier } from "@/lib/content/types"
import { cn } from "@/lib/utils"
import { DialLegend, YearDial } from "./year-dial"

/*
 * Paliers de l'abonnement. Standard sur fond clair, Premium en carte sombre au liseré dégradé : le
 * palier le plus complet se distingue sans changer de charte (même sombre que la bande de l'accueil).
 * Chaque carte porte le cadran de son année : supervision, bilans trimestriels et, en Premium, les
 * deux revues d'innovation.
 */

export function TierCards({ tiers, unit, contactHref }: { tiers: OfferTier[]; unit: string; contactHref: string }) {
  return (
    <div className={cn("grid items-stretch gap-[clamp(1rem,2vw,1.375rem)]", tiers.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
      {tiers.map((t, i) => {
        const dark = Boolean(t.innovation)
        return (
          <Reveal key={t.name} delay={i * 0.08} className="flex min-h-full">
            <article
              className={cn(
                "relative flex w-full flex-col overflow-hidden rounded-[1.75rem]",
                dark
                  ? "theme-dark bg-[#06070a] p-px shadow-[var(--shadow-lg)] before:absolute before:inset-0 before:rounded-[1.75rem] before:bg-[linear-gradient(140deg,#7d96ff_0%,#7a5cff_35%,#ffffff1f_60%,#ffffff12_100%)]"
                  : "border border-line bg-surface shadow-[var(--shadow)]"
              )}
            >
              <div className={cn("relative flex h-full flex-col p-[clamp(1.5rem,3vw,2.25rem)]", dark && "rounded-[1.6875rem] bg-[#06070a]")}>
                {/* Halo du palier Premium, en haut à droite */}
                {dark ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,#3355ff55,#7a5cff22_55%,transparent)]"
                  />
                ) : null}

                <header className="relative flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h3 className="m-0 text-[1.45rem] text-ink">{t.name}</h3>
                    {t.code ? (
                      <span className="rounded-full border border-line-strong px-2.5 py-[0.1875rem] text-[0.75rem] font-semibold tracking-[0.02em] text-ink-2">{t.code}</span>
                    ) : null}
                  </div>
                  {t.badge ? (
                    <span className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-3 py-1 text-[0.75rem] font-semibold text-white">{t.badge}</span>
                  ) : null}
                </header>

                <p className="relative mt-6 mb-0 flex items-baseline gap-1.5">
                  <strong className="font-display text-[clamp(2.8rem,4.6vw,3.6rem)] leading-none font-semibold tracking-[-0.05em] text-ink">
                    {formatEuros(t.amount).replace(/\s?€$/, "")}
                  </strong>
                  <span className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-ink">€&nbsp;HT</span>
                </p>
                <p className="relative mt-2 mb-0 text-sm text-ink-3">par mois et par {unit}</p>
                {t.commitment ? <p className="relative mt-1 mb-0 text-sm font-medium text-ink-2">{t.commitment}</p> : null}
                <p className="relative mt-5 mb-0 text-[1.0625rem] font-medium text-ink">{t.tagline}</p>

                {/* L'année du palier : cadran et légende */}
                <div
                  className={cn(
                    "relative mt-7 grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-center gap-5 rounded-[1.25rem] border p-4 sm:grid-cols-[8.25rem_minmax(0,1fr)]",
                    dark ? "border-line bg-white/[0.03]" : "border-line bg-bg"
                  )}
                >
                  <YearDial innovation={dark} className="w-full" />
                  <DialLegend innovation={dark} />
                </div>

                <ul className="relative mt-7 mb-0 grid list-none gap-3 p-0">
                  {t.items.map((item, k) => (
                    <TierItem key={item} strong={Boolean(t.innovation) && k === 0}>
                      {item}
                    </TierItem>
                  ))}
                </ul>

                {t.innovation ? (
                  <div className="relative mt-6 rounded-[1.25rem] border border-brand/30 bg-[linear-gradient(160deg,#3355ff26,#7a5cff14_60%,transparent)] p-5">
                    <p className="mt-0 mb-3 flex items-center gap-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] text-brand uppercase">
                      <span aria-hidden="true" className="block size-2.5 rotate-45 rounded-[2px] bg-brand shadow-[0_0_0.625rem_var(--brand)]" />
                      Maintien en condition d&apos;innovation
                    </p>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {t.innovation.map((item) => (
                        <TierItem key={item} accent>
                          {item}
                        </TierItem>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="relative mt-auto pt-8">
                  <LinkButton href={`${contactHref}&palier=${encodeURIComponent(t.name)}`} variant={dark ? "inverse" : "line"} size="md" arrow className="w-full">
                    Choisir {t.name}
                  </LinkButton>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

function TierItem({ children, strong, accent }: { children: React.ReactNode; strong?: boolean; accent?: boolean }) {
  return (
    <li className="grid grid-cols-[1.375rem_minmax(0,1fr)] items-start gap-x-3 text-[0.9688rem] leading-snug">
      <span
        aria-hidden="true"
        className={cn("mt-[1px] grid size-[1.375rem] place-items-center rounded-full", accent ? "bg-brand text-white" : "bg-brand-soft text-brand")}
      >
        <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5l3 3 6-6.5" />
        </svg>
      </span>
      <span className={cn(strong ? "font-semibold text-ink" : "text-ink-2")}>{children}</span>
    </li>
  )
}
