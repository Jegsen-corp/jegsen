import { Fragment, type ReactNode } from "react"
import Link from "next/link"
import { HeroBackdrop, SpinGlow } from "@/components/motion/ambient"
import { AboveFold, Reveal } from "@/components/motion/reveal"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"
import { ButtonRow, LinkButton } from "./links"
import { JsonLd, breadcrumbLd } from "./json-ld"
import { keepHyphenated } from "./typo"

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("eyebrow", className)}>{children}</span>
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center,
  className,
}: {
  eyebrow: ReactNode
  title?: ReactNode
  lead?: ReactNode
  center?: boolean
  className?: string
}) {
  return (
    <Reveal
      className={cn(
        "mb-[clamp(2.5rem,6vw,4.5rem)] max-w-[47.5rem]",
        center && "mx-auto text-center [&_.lead]:mx-auto",
        className
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      {title && <h2>{keepHyphenated(title)}</h2>}
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  )
}

export type Crumb = { label: string; href?: string }

export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Accueil", href: "/" }, ...items]
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <Breadcrumb aria-label="Fil d'Ariane" className="mb-[1.625rem]">
        <BreadcrumbList className="gap-2 text-sm text-ink-3 sm:gap-2">
          {all.map((c, i) => (
            <Fragment key={c.label}>
              <BreadcrumbItem>
                {c.href && i < all.length - 1 ? (
                  <BreadcrumbLink asChild className="-my-1 inline-block py-1 hover:text-ink">
                    <Link href={c.href}>{c.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="text-ink-3">{c.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {i < all.length - 1 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  )
}

/** En-tête des pages intérieures. */
export function PageHero({
  crumbs,
  blobs,
  className,
  children,
}: {
  crumbs?: Crumb[]
  blobs?: (1 | 2 | 3)[]
  className?: string
  children: ReactNode
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pt-[clamp(7rem,14vw,9.375rem)] pb-[3.75rem]", className)}>
      {blobs && <HeroBackdrop blobs={blobs} />}
      <div className="container-site">
        {crumbs && <Crumbs items={crumbs} />}
        <AboveFold>{children}</AboveFold>
      </div>
    </section>
  )
}

export function Facts({ facts, delay }: { facts: { label: string; value: string }[]; delay?: number }) {
  return (
    // Téléphone : grille de deux colonnes alignées (la dernière case seule prend la largeur) ; au-delà, pastilles en ligne.
    <Reveal delay={delay} className="mt-[1.875rem] grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap [&>:last-child:nth-child(odd)]:col-span-2">
      {facts.map((f) => (
        <div key={f.value} className="rounded-2xl border border-line bg-surface px-[1.125rem] py-3.5 sm:min-w-[11.25rem]">
          <small className="block text-xs font-semibold tracking-[0.06em] text-ink-3 uppercase">{f.label}</small>
          <strong className="font-display text-[1.1875rem] tracking-[-0.02em]">{f.value}</strong>
        </div>
      ))}
    </Reveal>
  )
}

export function Checklist({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("checklist", className)}>
      {items.map((item, i) => (
        <li key={i}>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Deux colonnes : titre à gauche, contenu à droite. */
export function Split({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("container-site grid gap-[clamp(2rem,6vw,5rem)] md:grid-cols-2", className)}>{children}</div>
  )
}

export function CtaBlock({
  title = "Combien l'IA peut-elle vous faire gagner ?",
  lead = "Un premier échange de 30 minutes pour regarder un de vos processus et vous dire, chiffres à l'appui, si l'automatisation en vaut la peine.",
}: {
  title?: string
  lead?: string
}) {
  return (
    <section className="section-tight">
      <div className="container-site">
        <Reveal
          variant="scale"
          className="relative isolate overflow-hidden rounded-[clamp(1.5rem,4vw,2.75rem)] border border-line bg-surface px-(--gutter) py-[clamp(3.5rem,8vw,6.875rem)] text-center"
        >
          <SpinGlow />
          <Eyebrow>Premier échange offert</Eyebrow>
          <h2 className="mx-auto max-w-[16ch]">{keepHyphenated(title)}</h2>
          <p className="lead mx-auto mb-8">{lead}</p>
          <ButtonRow className="justify-center">
            <LinkButton href="/contact" arrow>
              Réserver un échange
            </LinkButton>
            <LinkButton href="/offres/diagnostic-rentabilite-ia" variant="line">
              Voir le diagnostic
            </LinkButton>
          </ButtonRow>
        </Reveal>
      </div>
    </section>
  )
}

/** Espace réservé pendant le chargement d'une page dépendant de l'URL. */
export function PageFallback() {
  return <div aria-hidden="true" className="min-h-svh" />
}
