import Link from "next/link"
import type { ReactNode } from "react"
import { Appel, LienCta, Miettes } from "@/components/huile/ui"
import { articleHref, articles, formatDate, getArticle } from "@/lib/content/articles"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"
import { JsonLd } from "./json-ld"

export function articleMetadata(slug: string) {
  const a = getArticle(slug)
  return pageMeta({ title: a.metaTitle, description: a.description, path: articleHref(slug) })
}

/** Article : colonne de lecture centrée, « En bref » en tête (le bloc .note du contenu). */
export function ArticleLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const a = getArticle(slug)
  const others = articles.filter((o) => o.slug !== slug)
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.published,
          dateModified: a.verified,
          inLanguage: "fr-FR",
          url: `${site.url}${articleHref(slug)}`,
          author: { "@id": `${site.url}/#organisation` },
          publisher: { "@id": `${site.url}/#organisation` },
        }}
      />
      <div className="wrap haut">
        <Miettes items={[{ label: "Ressources", href: "/ressources" }, { label: a.crumb }]} />
      </div>
      <article>
        <header style={{ maxWidth: 820, margin: "0 auto", padding: "80px var(--marge) 0", textAlign: "center", boxSizing: "content-box" }}>
          <p className="surtitre">
            {a.category} · {a.readingTime} de lecture
          </p>
          <h1 className="h1" style={{ marginTop: 22, fontSize: "clamp(34px,4vw,58px)", lineHeight: 1.06 }}>
            {a.title}
          </h1>
          <p className="gris" style={{ margin: "26px 0 0", fontSize: 15 }}>
            Publié le <time dateTime={a.published}>{formatDate(a.published)}</time> · sources vérifiées le <time dateTime={a.verified}>{formatDate(a.verified)}</time>
          </p>
        </header>
        <div className="prose article" style={{ maxWidth: 760, margin: "0 auto", padding: "64px var(--marge) 0", boxSizing: "content-box" }}>
          {children}
          <p style={{ fontSize: 14, color: "var(--gris-fonce)", marginTop: 40 }}>
            Cet article a une vocation informative et ne constitue pas un conseil juridique, fiscal ou comptable.
          </p>
        </div>
      </article>
      <section className="wrap sec">
        <h2 className="h2 petit">À lire aussi.</h2>
        <div className="g-2" style={{ marginTop: 28, gap: 48 }}>
          {others.map((o) => (
            <Link key={o.slug} href={articleHref(o.slug)} className="filet" style={{ display: "block", paddingTop: 24 }}>
              <span className="surtitre">
                {o.category} · {o.readingTime}
              </span>
              <span style={{ display: "block", marginTop: 10, fontFamily: "var(--ft)", fontSize: 22, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.2 }}>
                {o.title}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Appel />
    </>
  )
}

/** Liste des ressources : un article à la une, puis deux colonnes. */
export function RessourcesListe() {
  const [une, ...reste] = articles
  const meta = (x: typeof une) => (
    <p className="gris" style={{ margin: "18px 0 0", fontSize: 14 }}>
      {x.readingTime} de lecture · mis à jour le {formatDate(x.verified)}
    </p>
  )
  return (
    <>
      <section className="wrap haut">
        <Miettes items={[{ label: "Ressources" }]} />
        <div className="g-split inverse-res" style={{ marginTop: 64, alignItems: "end" }}>
          <h1 className="h1" style={{ maxWidth: "11ch" }}>
            <span className="surtitre" style={{ display: "block", marginBottom: 22, fontFamily: "var(--fi)" }}>
              Ressources sur l'IA en entreprise
            </span>
            Comprendre avant d'automatiser.
          </h1>
          <p className="corps" style={{ paddingBottom: 12, fontSize: 18 }}>Des articles courts, sourcés et datés sur l'IA en entreprise.</p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: 96 }}>
        <div className="g-split inverse-res une" style={{ alignItems: "end", padding: "48px 0 56px", borderTop: "1px solid var(--filet-fort)" }}>
          <div>
            <p className="surtitre">À la une · {une.category}</p>
            <h2 className="h1" style={{ marginTop: 22, fontSize: "clamp(32px,4.2vw,60px)", lineHeight: 1.02, maxWidth: "17ch" }}>
              <Link href={articleHref(une.slug)}>{une.title}</Link>
            </h2>
          </div>
          <div>
            <p className="corps" style={{ fontSize: 18 }}>{une.description}</p>
            {meta(une)}
            <LienCta href={articleHref(une.slug)} style={{ marginTop: 26 }}>
              Lire l'article<span className="sr"> : {une.title}</span>
            </LienCta>
          </div>
        </div>
        <div className="g-2 liste-res" style={{ gap: 0, borderTop: "1px solid var(--filet)", borderBottom: "1px solid var(--filet)" }}>
          {reste.map((a) => (
            <div key={a.slug}>
              <p className="surtitre">{a.category}</p>
              <h2 style={{ margin: "16px 0 0", fontFamily: "var(--ft)", fontSize: "clamp(24px,2.2vw,32px)", fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.12, maxWidth: "20ch" }}>
                <Link href={articleHref(a.slug)}>{a.title}</Link>
              </h2>
              <p className="corps" style={{ marginTop: 16, fontSize: 16.5, maxWidth: "46ch" }}>{a.description}</p>
              {meta(a)}
            </div>
          ))}
        </div>
      </section>
      <Appel />
    </>
  )
}
