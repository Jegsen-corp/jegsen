import Link from "next/link"
import type { Metadata } from "next"
import { CielVivant } from "@/components/huile/ciel-vivant"
import { SchemaCerveau } from "@/components/huile/schema-cerveau"
import { Appel, LienCta, Peint, TitreDecale, fluide } from "@/components/huile/ui"
import { offerHref } from "@/lib/content/offers"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMeta({ title: site.title, description: site.description, path: "/" })

const OFFRES = [
  { slug: "diagnostic-rentabilite-ia", nom: "Diagnostic", dessus: "", prix: "1\u202f500", texte: "Où l'IA rapporte chez vous, et où elle ne rapporte pas.", detail: "1 semaine · forfait" },
  { slug: "sprint-integration-ia", nom: "Intégration", dessus: "dès", prix: "2\u202f900", texte: "Un processus en production, dans vos outils.", detail: "2 à 6 semaines · sur devis" },
  { slug: "programme-formation-ia", nom: "Formation", dessus: "", prix: "950", texte: "Vos équipes formées sur leurs propres tâches.", detail: "par personne · 2 jours" },
  { slug: "maintenance-suivi-ia", nom: "Maintenance", dessus: "", prix: "290", texte: "Supervisé, mis à jour, gains suivis.", detail: "par mois et par workflow · forfait" },
]

const PRINCIPES = [
  "Le gain est chiffré avant le projet.",
  "Livré en production, dans vos outils.",
  "Les exceptions remontent à votre équipe.",
  "Ce qui ne rapporte pas est arrêté.",
]

export default function Accueil() {
  return (
    <>
      <section className="heros">
        <img src="/huile/ciel.webp" alt="" fetchPriority="high" />
        <CielVivant />
        <div className="voile" />
        <div className="contenu">
          <TitreDecale l1="L'IA, un levier" l2="de rentabilité." />
          <div className="sous">
            <p className="apparait">Pour les PME et les ETI. Des gains chiffrés avant de commencer, mesurés une fois en production.</p>
            <Peint href="/contact" className="apparait tard">
              Réserver 30 minutes
            </Peint>
          </div>
        </div>
      </section>

      <section className="wrap offres-v" style={{ paddingTop: 60, paddingBottom: fluide(140, 88) }}>
        <div className="tete" style={{ alignItems: "baseline", marginBottom: fluide(70, 40) }}>
          <h2 className="h2">Nos offres.</h2>
          <span style={{ fontSize: 15, color: "var(--gris)" }}>Prix publics, hors taxes.</span>
        </div>
        <div className="g-4" style={{ columnGap: 0 }}>
          {OFFRES.map((o, k) => (
            <Link key={o.slug} href={offerHref(o.slug)} className="maj">
              <h3 className="nom" style={{ margin: 0, color: k === 0 ? "var(--bleu-clair)" : undefined }}>
                {o.nom}
              </h3>
              <span className="des">{o.dessus}</span>
              <p className="gros grand-prix revele" style={{ margin: "4px 0 0" }}>
                {o.prix}
                <sup>€</sup>
              </p>
              <p>{o.texte}</p>
              <div style={{ marginTop: 14, fontSize: 14, color: "var(--gris)" }}>{o.detail}</div>
              <span className="va">
                Découvrir<span className="sr"> : {o.nom}</span> →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: fluide(130, 72), paddingBottom: fluide(130, 72) }}>
        <div className="g-split" style={{ gap: 40 }}>
          <div>
            <p className="surtitre" style={{ marginBottom: 20 }}>Cerveau d'entreprise</p>
            <h2 className="h2" style={{ fontSize: fluide(52, 32), letterSpacing: "-0.03em" }}>
              Vos données deviennent le cerveau de votre entreprise.
            </h2>
            <p className="lead" style={{ marginTop: 26, fontSize: 19, color: "var(--texte)" }}>
              Procédures, contrats, fiches produits, historique des échanges : nous rassemblons ce savoir dispersé. Vos équipes l'interrogent en langage courant, vos automatisations s'appuient dessus.
            </p>
            <LienCta href="/cas-usage/cerveau-entreprise" style={{ marginTop: 38 }}>
              Découvrir le cerveau d'entreprise
            </LienCta>
          </div>
          <SchemaCerveau />
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: fluide(110, 72), paddingBottom: fluide(120, 72) }}>
        <h2 className="h2" style={{ fontSize: fluide(52, 30), maxWidth: "24ch", margin: "0 auto", textAlign: "center", lineHeight: 1.08, letterSpacing: "-0.025em", textWrap: "balance" }}>
          Les grandes entreprises utilisent déjà l'IA. Les petites, beaucoup moins.
        </h2>
        <div className="g-2 chiffres-pme" style={{ marginTop: fluide(88, 48), gap: 0, textAlign: "center" }}>
          <div>
            <p className="chiffre" style={{ margin: 0 }}>58 %</p>
            <p style={{ margin: "22px 0 0", fontSize: 16, color: "var(--gris-fonce)" }}>250 salariés et plus</p>
          </div>
          <div style={{ color: "var(--bleu-clair)" }}>
            <p className="chiffre" style={{ margin: 0 }}>15 %</p>
            <p style={{ margin: "22px 0 0", fontSize: 16, color: "var(--gris-fonce)" }}>10 à 49 salariés</p>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: fluide(120, 72), paddingBottom: fluide(120, 72) }}>
        <div className="g-split large centre">
          <h2 className="titre" style={{ fontSize: fluide(68, 40) }}>Une personne garde la main.</h2>
          <div className="lignes">
            {PRINCIPES.map((p) => (
              <p key={p} style={{ fontSize: 21, lineHeight: 1.35, color: "var(--creme)" }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <Appel />
    </>
  )
}
