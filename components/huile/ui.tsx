import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { JsonLd, breadcrumbLd, faqLd } from "@/components/site/json-ld"
import { RichText } from "@/components/site/rich-text"
import type { FaqItem, Step } from "@/lib/content/types"

/*
 * Briques de la direction « Huile ». Les tailles viennent des maquettes en 1440 px ;
 * clamp() les replie sur les écrans plus étroits (voir app/huile.css).
 */

/** Taille fluide : `px` à 1440 px de large, jamais moins de `min`. */
export const fluide = (px: number, min = Math.round(px * 0.45)) =>
  `clamp(${min}px, ${((px / 1440) * 100).toFixed(2)}vw, ${px}px)`

type Lien = { href: string; label: string }

export function Peint({ href, children, grand, className = "" }: { href: string; children: ReactNode; grand?: boolean; className?: string }) {
  return (
    <Link href={href} className={`peint${grand ? " grand" : ""} ${className}`}>
      {children} <i aria-hidden="true" />
    </Link>
  )
}

export function LienCta({ href, children, style }: { href: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <Link href={href} className="lien-cta" style={style}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  )
}

export function Boutons({ cta, lien, style }: { cta: Lien; lien?: Lien; style?: CSSProperties }) {
  return (
    <div className="boutons" style={style}>
      <Peint href={cta.href}>{cta.label}</Peint>
      {lien ? <LienCta href={lien.href}>{lien.label}</LienCta> : null}
    </div>
  )
}

/** Fil d'Ariane, avec ses données structurées. */
export function Miettes({ items }: { items: { label: string; href?: string }[] }) {
  const tous = [{ label: "Accueil", href: "/" }, ...items]
  return (
    <>
      <JsonLd data={breadcrumbLd(tous)} />
      <nav aria-label="Fil d'Ariane" className="miettes">
        <ol>
          {tous.map((c, i) => (
            <li key={c.label}>
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {c.href && i < tous.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current={i === tous.length - 1 ? "page" : undefined}>{c.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

/** Titre de section, avec une précision à droite si besoin. */
export function TeteSection({ titre, note, petit }: { titre: string; note?: string; petit?: boolean }) {
  return (
    <div className="tete">
      <h2 className={`h2${petit ? " petit" : ""}`}>{titre}</h2>
      {note ? <p className="corps gris" style={{ maxWidth: "42ch", textAlign: "right" }}>{note}</p> : null}
    </div>
  )
}

/** Titre en capitales sur deux lignes, la seconde décalée, comme sur l'accueil. */
export function TitreDecale({ l1, l2, taille, decal, as: As = "h1", style }: { l1: string; l2?: string; taille?: number; decal?: number; as?: "h1" | "h2"; style?: CSSProperties }) {
  const st: CSSProperties = { ...style }
  if (taille) st.fontSize = fluide(taille, 44)
  if (decal !== undefined) (st as Record<string, string>)["--decal"] = `${decal}px`
  return (
    <As className="titre" style={st}>
      <span className="l">{l1}</span>
      {l2 ? <span className="l"> {l2}</span> : null}
    </As>
  )
}

/** En-tête des pages d'offres : surtitre, titre en casse normale, phrase courte, boutons, et au besoin une ligne de repères. */
export function HerosOffre({ crumb, surtitre, titre, lead, cta, lien, reperes, centre }: {
  crumb: string; surtitre: string; titre: string; lead: string; cta: Lien; lien: Lien; reperes?: ReactNode; centre?: boolean
}) {
  return (
    <section className="wrap haut" style={{ position: "relative" }}>
      <div className="halo" style={{ left: centre ? "50%" : "58%", top: 120, width: 1100, maxWidth: "100%", height: 560, transform: "translateX(-50%)" }} />
      <div className={centre ? "heros-centre" : undefined} style={{ position: "relative" }}>
        <Miettes items={[{ label: "Offres" }, { label: crumb }]} />
        <div>
          <p className="surtitre" style={{ marginTop: 72 }}>{surtitre}</p>
          <h1 className="h1" style={{ marginTop: 22, fontSize: fluide(96, 42), maxWidth: "13ch" }}>{titre}</h1>
          <p className="lead" style={{ marginTop: 36, maxWidth: 520, color: "var(--texte)", textWrap: "balance" }}>{lead}</p>
          <Boutons cta={cta} lien={lien} style={{ marginTop: 40 }} />
          {reperes ? <p className="reperes">{reperes}</p> : null}
        </div>
      </div>
    </section>
  )
}

export type Chiffre = { label: string; dessus?: string; valeur: ReactNode; unite?: string; detail: string }

/** Bande de chiffres à la manière des offres de l'accueil : filet bleu, libellé, grand chiffre, précision. */
export function Chiffres({ cols, note = "Prix publics, hors taxes.", className = "" }: { cols: Chiffre[]; note?: string; className?: string }) {
  return (
    <section className={`wrap sec ${className}`} style={{ position: "relative" }}>
      <div className="halo" style={{ left: "50%", top: 60, width: 1200, maxWidth: "100%", height: 520, transform: "translateX(-50%)" }} />
      <div className="colonnes" style={{ position: "relative", ["--n" as string]: cols.length }}>
        {cols.map((c, k) => (
          <div key={c.label}>
            <p className="etiquette" style={{ margin: 0, color: k === 0 ? "var(--bleu-clair)" : undefined }}>{c.label}</p>
            <div style={{ marginTop: 22 }}>
              <span style={{ display: "block", height: 20, fontSize: 14, color: "var(--gris)" }}>{c.dessus ?? ""}</span>
              <p className="grand-prix" style={{ margin: "4px 0 0", fontSize: fluide(92, 64) }}>
                {c.valeur}
                {c.unite ? <sup>{c.unite}</sup> : null}
              </p>
            </div>
            <p style={{ margin: "18px 0 0", fontSize: 15.5, lineHeight: 1.45, color: "var(--gris)", maxWidth: "24ch" }}>{c.detail}</p>
          </div>
        ))}
      </div>
      {note ? <p className="gris" style={{ position: "relative", margin: "48px 0 0", maxWidth: 640, fontSize: 14, lineHeight: 1.5 }}>{note}</p> : null}
    </section>
  )
}

/** Titre en capitales à gauche, lignes à filets à droite, comme « Une personne garde la main. » */
export function Manifeste({ l1, l2, items, children, id }: { l1: string; l2?: string; items: ReactNode[]; children?: ReactNode; id?: string }) {
  return (
    <section className="wrap sec" id={id}>
      <div className="g-split large centre">
        <h2 className="h2">
          {l1}
          {l2 ? (
            <>
              <br />
              {l2}
            </>
          ) : null}
        </h2>
        <div>
          <div className="lignes">
            {items.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

/** Étapes en colonnes à filet vertical. */
export function Colonnes({ titre, steps, id, centre }: { titre: string; steps: Step[]; id?: string; centre?: boolean }) {
  return (
    <section className="wrap sec" id={id}>
      <h2 className={centre ? "h2 centre" : "h2"}>{titre}</h2>
      <ol className="colonnes" style={{ marginTop: 56, padding: 0, listStyle: "none", ["--n" as string]: steps.length }}>
        {steps.map((s, k) => (
          <li key={s.title}>
            <span className="num">{String(k + 1).padStart(2, "0")}</span>
            <h3 className="h3" style={{ marginTop: 14, fontSize: 24 }}>{s.title}</h3>
            <p className="corps" style={{ marginTop: 12, fontSize: 16 }}>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Questions fréquentes : réponses dans la page (lisibles par les moteurs), ouvertes au clic. */
export function Faq({ titre = "Questions fréquentes.", items, lead }: { titre?: string; items: FaqItem[]; lead?: string }) {
  return (
    <section className="wrap sec">
      <JsonLd data={faqLd(items)} />
      <div className="g-split">
        <div>
          <h2 className="h2">{titre}</h2>
          {lead ? <p className="corps gris" style={{ marginTop: 18, maxWidth: "30ch" }}>{lead}</p> : null}
        </div>
        <div>
          {items.map((q) => (
            <details key={q.q} className="faq-q">
              <summary className="faq-s">
                <span>{q.q}</span>
                <i aria-hidden="true">+</i>
              </summary>
              <div className="rep">
                <RichText text={q.a} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Appel final, centré, en capitales. */
export function Appel({ titre = "Combien l'IA peut-elle vous rapporter ?", bouton = "Réserver 30 minutes", href = "/contact", lead }: { titre?: string; bouton?: string; href?: string; lead?: string }) {
  return (
    <section className="appel">
      <div className="halo" style={{ left: "50%", top: "50%", width: 1100, maxWidth: "100%", height: 520, transform: "translate(-50%,-50%)" }} />
      <h2 className="titre">{titre}</h2>
      {lead ? <p className="lead" style={{ position: "relative", margin: "28px auto 0", maxWidth: "34ch", color: "var(--texte)" }}>{lead}</p> : null}
      <Peint href={href} grand>{bouton}</Peint>
    </section>
  )
}

/** Fragment du tableau en pleine largeur, en haut d'une section, fondu vers le noir. */
export function CielHaut({ position, taille, hauteur, fondu = 35 }: { position: string; taille: string; hauteur: number; fondu?: number }) {
  return (
    <div
      aria-hidden="true"
      className="ciel-haut"
      style={{ height: hauteur, backgroundImage: "url(/huile/ciel.webp)", backgroundPosition: position, backgroundSize: taille, ["--fondu" as string]: `${fondu}%` }}
    />
  )
}

/** Médaillon peint, le logo au centre. */
export function Medaillon({ diametre, position = "50% 40%", logo = 56, className = "", vivant }: { diametre: number; position?: string; logo?: number; className?: string; vivant?: boolean }) {
  return (
    <div className={`medaillon${vivant ? " pouls" : ""} ${className}`} style={{ width: diametre, height: diametre }}>
      <img src="/huile/ciel-1440.webp" alt="" className={vivant ? "derive" : undefined} style={{ objectPosition: position }} />
      <div className="logo">
        <svg width={logo} height={logo} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12A9 9 0 1 0 12 3" fill="none" stroke="#f3f4f6" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="3" cy="12" r="2.4" fill="#3355ff" stroke="#f3f4f6" strokeWidth=".8" />
          <circle cx="12" cy="12" r="1.9" fill="#f3f4f6" />
        </svg>
      </div>
    </div>
  )
}

/** Cadre sombre d'une scène de cas d'usage. */
export function CadreScene({ children, padding = "26px 44px", no }: { children: ReactNode; padding?: string; no?: string }) {
  return (
    <div className="scene-cadre" style={{ padding }}>
      {no ? <span className="no creux">{no}</span> : null}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  )
}

/** Puces à carré bleu. */
export function Puces({ items, style }: { items: ReactNode[]; style?: CSSProperties }) {
  return (
    <ul className="puces" style={style}>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  )
}
